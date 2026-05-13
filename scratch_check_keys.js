const mysql = require('mysql2/promise');
require('dotenv').config();

async function checkKeys() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
        database: process.env.DB_NAME || 'hospital_db'
    });

    const [tables] = await connection.query('SHOW TABLES');
    const tableNames = tables.map(t => Object.values(t)[0]);

    for (const table of tableNames) {
        const [indexes] = await connection.query(`SHOW INDEX FROM \`${table}\``);
        console.log(`Table: ${table} - Index Count: ${indexes.length}`);
        if (indexes.length > 50) {
            console.log(`Warning: ${table} has ${indexes.length} indexes!`);
            // Show unique index names
            const indexNames = [...new Set(indexes.map(i => i.Key_name))];
            console.log(`Unique Index Names Count: ${indexNames.length}`);
            console.log(`Sample Index Names: ${indexNames.slice(0, 5).join(', ')}`);
        }
    }

    await connection.end();
}

checkKeys().catch(console.error);
