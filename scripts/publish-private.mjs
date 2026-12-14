// Uploads the confidential projects to the database. Run after editing private/:
//
//   npm run publish-private
import { readFileSync } from 'node:fs';
import { MongoClient } from 'mongodb';

process.loadEnvFile(new URL('../.env.local', import.meta.url));
if (!process.env.MONGODB_URI) throw new Error('Add MONGODB_URI to .env.local first.');

const read = (file) => readFileSync(new URL(`../private/${file}`, import.meta.url));
const projects = JSON.parse(read('confidential.json')).map((p, order) => ({
    ...p,
    order,
    image: p.image ? `data:image/webp;base64,${read(p.image).toString('base64')}` : '',
}));

const client = await new MongoClient(process.env.MONGODB_URI).connect();
try {
    const collection = client.db('creativelink').collection('projects');
    await collection.deleteMany({});
    await collection.insertMany(projects);
    console.log(`Uploaded ${projects.length} confidential projects.`);
} finally {
    await client.close();
}
