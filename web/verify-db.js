const { Client } = require('pg');

const client = new Client({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/marly_mock',
});

async function verify() {
    console.log('Connecting to database...');
    try {
        await client.connect();
        console.log('Connected successfully!');

        const res = await client.query('SELECT NOW(), version()');
        console.log('Database Time:', res.rows[0].now);
        console.log('Postgres Version:', res.rows[0].version);

        // Enable vector extension if missing
        try {
            await client.query('CREATE EXTENSION IF NOT EXISTS vector');
            console.log('✅ Enabled pgvector extension');
        } catch (e) {
            console.log('Error enabling pgvector:', e.message);
        }

        // Check if vector extension is enabled (as per marly requirements)
        try {
            const vecRes = await client.query('SELECT * FROM pg_extension WHERE extname = \'vector\'');
            if (vecRes.rows.length > 0) {
                console.log('✅ pgvector extension is ENABLED');
            } else {
                console.log('❌ pgvector extension is NOT enabled');
            }
        } catch (e) {
            console.log('Error checking ext:', e.message);
        }

        await client.end();
        process.exit(0);
    } catch (err) {
        console.error('Connection Failed:', err);
        process.exit(1);
    }
}

verify();
