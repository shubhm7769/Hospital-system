const mysql = require('mysql2/promise');
require('dotenv').config();

async function resetDatabase() {
    try {
        console.log('Connecting to MySQL to reset database...');
        
        // Connect without database selected to drop it
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASS || ''
        });

        const dbName = process.env.DB_NAME || 'hospital_db';

        console.log(`Dropping database '${dbName}'...`);
        await connection.query(`DROP DATABASE IF EXISTS \`${dbName}\`;`);
        
        console.log(`Creating database '${dbName}'...`);
        await connection.query(`CREATE DATABASE \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);

        console.log(`✅ Database '${dbName}' has been reset successfully!`);
        console.log('You can now run `npm start` to generate fresh tables.');
        
        await connection.end();
        process.exit(0);

    } catch (err) {
        console.error('❌ Error resetting database:', err);
        process.exit(1);
    }
}

resetDatabase();
