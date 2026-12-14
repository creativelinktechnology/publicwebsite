import { getDb } from './_lib/db.js';
import { readJson, refundAttempt, sha256, takeAttempt } from './_lib/security.js';

// Checks a company password, records the visit and returns the confidential projects.
export default async function handler(req, res) {
    const body = readJson(req, res);
    if (!body) return;
    try {
        const db = await getDb();
        if (!(await takeAttempt(db, req, 'unlock', 10))) return res.status(429).json({ error: 'Too many tries.' });

        const password = typeof body.password === 'string' ? body.password.trim().toLowerCase().slice(0, 100) : '';
        const now = new Date();
        const code = await db.collection('codes').findOneAndUpdate(
            { hash: sha256(password), active: true, $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] },
            { $inc: { opens: 1 }, $set: { lastOpenedAt: now }, $push: { history: { $each: [now], $slice: -50 } } },
        );
        if (!code) return res.status(401).json({ error: 'Wrong password.' });
        await refundAttempt(db, req, 'unlock');

        const projects = await db.collection('projects').find({}, { projection: { _id: 0 } }).sort({ order: 1 }).toArray();
        res.status(200).json({ projects });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Unavailable.' });
    }
}
