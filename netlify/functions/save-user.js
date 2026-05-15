import { MongoClient } from 'mongodb';

// MongoDB connection string (password @ is URL-encoded as %40)
const MONGO_URI = 'mongodb+srv://r44mbh_db_user:Gs1173k35SXPsi83@cluster0.7z1vxg7.mongodb.net/?retryWrites=true&w=majority';

let cachedClient = null;

async function getClient() {
    if (cachedClient) return cachedClient;
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    cachedClient = client;
    return client;
}

export default async (req) => {
    // Only accept POST requests
    if (req.method !== 'POST') {
        return new Response(JSON.stringify({ error: 'Method not allowed' }), {
            status: 405,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    try {
        const { name, email } = await req.json();

        // Validate inputs
        if (!name || name.trim().length < 2) {
            return new Response(
                JSON.stringify({ error: 'Name must be at least 2 characters' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        if (!email || !email.includes('@')) {
            return new Response(
                JSON.stringify({ error: 'A valid email is required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const client = await getClient();
        const db = client.db('RaamPortfolio');
        const collection = db.collection('visitors');

        // Build the visitor document with IST date/time
        const now = new Date();
        const istOptions = { timeZone: 'Asia/Kolkata' };
        const visitDate = now.toLocaleDateString('en-IN', istOptions);
        const visitTime = now.toLocaleTimeString('en-IN', {
            ...istOptions,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        });

        const visitor = {
            name: name.trim(),
            email: email.trim(),
            visitDate,
            visitTime,
            timestamp: now,
        };

        const result = await collection.insertOne(visitor);

        console.log(`📝 Visitor logged: ${name.trim()} (${email.trim()}) at ${visitDate} ${visitTime}`);

        return new Response(
            JSON.stringify({ success: true, visitor: { ...visitor, _id: result.insertedId } }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
    } catch (error) {
        console.error('Save user error:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to save user. Please try again.' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
};

export const config = {
    path: '/api/save-user',
};
