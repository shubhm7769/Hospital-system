const autoSeed = require('./src/auto_seed');
const sequelize = require('./src/config/database');

(async () => {
    try {
        console.log('🚀 Manually triggering Lab Test seeding...');
        await autoSeed();
        console.log('✅ Done.');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
})();
