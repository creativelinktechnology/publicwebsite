import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';

export const sha256 = (text) => createHash('sha256').update(text).digest('hex');

const same = (a, b) => timingSafeEqual(Buffer.from(sha256(a)), Buffer.from(sha256(b)));

/* Company passwords: 16 random characters, without look-alikes such as 0/O or 1/l.
   About 79 bits, so a plain hash is enough to store them. */
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
export const newCode = () =>
    Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')).join('-');

/* Admin session: a random token in a cookie, listed in the database until it expires or you sign out.
   The stored id is keyed with ADMIN_PASSWORD, so changing the password signs everyone out. */
const HOURS = 8;
const adminPassword = () => {
    const value = process.env.ADMIN_PASSWORD ?? '';
    if (value.length < 14) throw new Error('ADMIN_PASSWORD must be set and at least 14 characters');
    return value;
};

export const checkAdminPassword = (input) => same(input, adminPassword());

const cookie = (value, seconds) => `cl_admin=${value}; HttpOnly; Secure; SameSite=Strict; Path=/api; Max-Age=${seconds}`;
const sessionId = (req) => {
    const token = /(?:^|;\s*)cl_admin=([0-9a-f]{64})/.exec(req.headers.cookie ?? '')?.[1];
    return token ? createHmac('sha256', adminPassword()).update(token).digest('hex') : null;
};

export const startSession = async (db, res) => {
    const token = randomBytes(32).toString('hex');
    await db.collection('sessions').insertOne({
        _id: createHmac('sha256', adminPassword()).update(token).digest('hex'),
        expiresAt: new Date(Date.now() + HOURS * 3600_000),
    });
    res.setHeader('Set-Cookie', cookie(token, HOURS * 3600));
};

export const endSession = async (db, req, res) => {
    const _id = sessionId(req);
    if (_id) await db.collection('sessions').deleteOne({ _id });
    res.setHeader('Set-Cookie', cookie('', 0));
};

export const isSignedIn = async (db, req) => {
    const _id = sessionId(req);
    return Boolean(_id) && Boolean(await db.collection('sessions').findOne({ _id, expiresAt: { $gt: new Date() } }));
};

/* Guess limiting: a fixed number of wrong passwords per visitor per 15 minutes.
   Each try is counted before the password is checked, so many requests sent at once
   cannot slip past the limit. A correct password gives its try back. */
const visitor = (req, scope) => {
    const ip = req.headers['x-real-ip'] ?? String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? '').split(',')[0];
    return `${scope}:${sha256(ip.trim())}`; // the address itself is not stored
};

export const takeAttempt = async (db, req, scope, limit) => {
    const _id = visitor(req, scope);
    const attempts = db.collection('attempts');
    await attempts.deleteOne({ _id, expiresAt: { $lte: new Date() } });
    const found = await attempts.findOneAndUpdate(
        { _id },
        { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(Date.now() + 15 * 60_000) } },
        { upsert: true, returnDocument: 'after' },
    );
    return found.count <= limit;
};

export const refundAttempt = (db, req, scope) =>
    db.collection('attempts').updateOne({ _id: visitor(req, scope) }, { $inc: { count: -1 } });

// Both endpoints accept only JSON POSTs, which other websites cannot send with our cookie.
export const readJson = (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST' || !String(req.headers['content-type']).startsWith('application/json')) {
        res.status(405).json({ error: 'Send a JSON POST request.' });
        return null;
    }
    return req.body && typeof req.body === 'object' ? req.body : {};
};
