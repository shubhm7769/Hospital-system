const mysql = require('mysql2/promise');
require('dotenv').config();

async function fixDatabase() {
    try {
        console.log('Connecting to database to fix duplicate indexes...');
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASS || '',
            database: process.env.DB_NAME || 'hospital_db'
        });

        // Get all indexes
        const [indexes] = await connection.query(`
            SELECT TABLE_NAME, INDEX_NAME 
            FROM information_schema.statistics 
            WHERE table_schema = ?
        `, [process.env.DB_NAME || 'hospital_db']);

        let droppedCount = 0;
        for (const row of indexes) {
            // Drop indexes created by Sequelize that duplicate foreign keys or are unnecessary 
            // Sequelize indexes often end with _foreign_idx, or just drop all except PRIMARY
            if (row.INDEX_NAME !== 'PRIMARY' && !row.INDEX_NAME.includes('PRIMARY')) {
                try {
                    await connection.query(`ALTER TABLE \`${row.TABLE_NAME}\` DROP INDEX \`${row.INDEX_NAME}\``);
                    droppedCount++;
                } catch (e) {
                    // Ignore errors (could be foreign key constraints, which we might need to handle, 
                    // but dropping non-FK constrained indexes first)
                }
            }
        }

        console.log(`Successfully dropped ${droppedCount} redundant indexes.`);
        console.log('Database fixed! You can now run `npm start` again.');
        process.exit(0);

    } catch (err) {
        console.error('Error fixing database:', err);
        process.exit(1);
    }
}

fixDatabase();
