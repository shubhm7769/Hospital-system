const { Ward, Medicine, Bed, Room } = require('./src/models');
const sequelize = require('./src/config/database');

async function checkData() {
    try {
        await sequelize.authenticate();
        const wardCount = await Ward.count();
        const medCount = await Medicine.count();
        const bedCount = await Bed.count();
        const roomCount = await Room.count();
        
        console.log('--- Database Stats ---');
        console.log(`Wards: ${wardCount}`);
        console.log(`Medicines: ${medCount}`);
        console.log(`Beds: ${bedCount}`);
        console.log(`Rooms: ${roomCount}`);
        console.log('----------------------');
        
        process.exit(0);
    } catch (err) {
        console.error('Error checking data:', err);
        process.exit(1);
    }
}

checkData();
