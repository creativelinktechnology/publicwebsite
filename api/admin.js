import { ObjectId } from 'mongodb';
import { getDb } from './_lib/db.js';
import {
    checkAdminPassword, endSession, isSignedIn, newCode, readJson, refundAttempt, sha256, startSession, takeAttempt,
} from './_lib/security.js';

// Everything the /admin dashboard does.
export default async function handler(req, res) {
    const body = readJson(req, res);
    if (!body) return;
    try {
        const db = await getDb();

        if (body.action === 'login') {
            if (!(await takeAttempt(db, req, 'admin', 5))) return res.status(429).json({ error: 'Too many tries. Wait 15 minutes.' });
            if (!checkAdminPassword(String(body.password ?? ''))) {
                return res.status(401).json({ error: 'Wrong password.' });
            }
            await refundAttempt(db, req, 'admin');
            await startSession(db, res);
            return res.status(200).json({ ok: true });
        }
        if (body.action === 'logout') {
            await endSession(db, req, res);
            return res.status(200).json({ ok: true });
        }
        if (!(await isSignedIn(db, req))) return res.status(401).json({ error: 'Sign in first.' });

        const codes = db.collection('codes');
        let created;

        if (body.action === 'create') {
            const company = String(body.company ?? '').trim().slice(0, 80);
            const days = Math.min(Math.max(Math.floor(Number(body.days)) || 0, 0), 3650);
            if (!company) return res.status(400).json({ error: 'Enter a company name.' });
            created = newCode();
            await codes.insertOne({
                company,
                hash: sha256(created),
                hint: created.slice(-4),
                active: true,
                opens: 0,
                history: [],
                createdAt: new Date(),
                lastOpenedAt: null,
                expiresAt: days ? new Date(Date.now() + days * 86400_000) : null,
            });
        } else if (body.action === 'setActive' || body.action === 'delete') {
            if (!ObjectId.isValid(body.id)) return res.status(400).json({ error: 'Unknown password.' });
            const filter = { _id: new ObjectId(body.id) };
            if (body.action === 'delete') await codes.deleteOne(filter);
            else await codes.updateOne(filter, { $set: { active: Boolean(body.active) } });
        } else if (body.action !== 'list') {
            return res.status(400).json({ error: 'Unknown action.' });
        }

        // The stored hash never leaves the server.
        const list = await codes.find({}, { projection: { hash: 0 } }).sort({ createdAt: -1 }).toArray();
        res.status(200).json({ codes: list, created });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'The database or settings are not ready. Check the server logs.' });
    }
}
