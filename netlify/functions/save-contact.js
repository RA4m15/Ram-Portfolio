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
    if (req.method !== 'POST') {
        return new Response(JSON.stringify({ error: 'Method not allowed' }), {
            status: 405,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    try {
        const { name, email, subject, message } = await req.json();

        // Validate inputs
        if (!name || !email || !subject || !message) {
            return new Response(
                JSON.stringify({ error: 'All fields are required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const client = await getClient();
        const db = client.db('RaamPortfolio');
        const collection = db.collection('contact_messages');

        // Build the message document with IST date/time
        const now = new Date();
        const istOptions = { timeZone: 'Asia/Kolkata' };
        const sentDate = now.toLocaleDateString('en-IN', istOptions);
        const sentTime = now.toLocaleTimeString('en-IN', {
            ...istOptions,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        });

        const msg = {
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            sentDate,
            sentTime,
            timestamp: now,
        };

        const result = await collection.insertOne(msg);

        console.log(`💬 Contact message from ${name.trim()} (${email.trim()}) — "${subject.trim()}" at ${sentDate} ${sentTime}`);

        return new Response(
            JSON.stringify({ success: true, message: { ...msg, _id: result.insertedId } }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
    } catch (error) {
        console.error('Save contact error:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to send message. Please try again.' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
};

export const config = {
    path: '/api/save-contact',
};
