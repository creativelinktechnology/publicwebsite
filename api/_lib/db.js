import { MongoClient } from 'mongodb';

// One connection is reused while the serverless function stays warm.
let ready;

const connect = async () => {
    if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
    const client = await new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 }).connect();
    const db = client.db('creativelink');
    await Promise.all([
        db.collection('codes').createIndex({ hash: 1 }, { unique: true }),
        // Expired admin sessions and old sign-in attempts delete themselves.
        db.collection('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
        db.collection('attempts').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ]);
    return db;
};

export const getDb = () => {
    ready ??= connect().catch((error) => {
        ready = undefined;
        throw error;
    });
    return ready;
};
