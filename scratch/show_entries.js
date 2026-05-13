const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
    }
);

async function showEntries() {
    try {
        await sequelize.authenticate();
        console.log('Connected to database.');

        const tables = await sequelize.getQueryInterface().showAllTables();
        console.log('\nTables in database:', tables);

        for (const table of tables) {
            console.log(`\n--- Entries in ${table} ---`);
            const [results] = await sequelize.query(`SELECT * FROM ${table} LIMIT 5`);
            if (results.length === 0) {
                console.log('No entries found.');
            } else {
                console.table(results);
            }
        }

        await sequelize.close();
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

showEntries();
