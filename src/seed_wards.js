const sequelize = require('./config/database');
const Ward = require('./models/Ward');

const Room = require('./models/Room');
const Bed = require('./models/Bed');

const wards = [
    { name: 'Cardiology Ward (General)', type: 'General', capacity: 20, charge: 1500 },
    { name: 'Neurology Ward (Private)', type: 'Semi-Private', capacity: 10, charge: 3500 },
    { name: 'Orthopedics ICU', type: 'ICU', capacity: 8, charge: 8000 },
    { name: 'Pediatrics NICU', type: 'NICU', capacity: 5, charge: 10000 },
    { name: 'Maternity Ward (Deluxe)', type: 'Deluxe', capacity: 12, charge: 5000 },
    { name: 'Oncology Ward (General)', type: 'General', capacity: 15, charge: 2000 },
    { name: 'General Surgery Ward', type: 'General', capacity: 25, charge: 1200 },
    { name: 'Emergency Observation Ward', type: 'Semi-Private', capacity: 10, charge: 3000 },
    { name: 'Psychiatry Ward', type: 'Deluxe', capacity: 10, charge: 4500 },
    { name: 'Burn ICU', type: 'ICU', capacity: 6, charge: 9000 }
];

async function seedWards() {
    try {
        await sequelize.authenticate();
        console.log('Database connected!');
        await sequelize.sync(); // ensure tables are created

        for (let i = 0; i < wards.length; i++) {
            const wardData = wards[i];
            const [ward] = await Ward.findOrCreate({
                where: { name: wardData.name },
                defaults: { name: wardData.name, type: wardData.type, capacity: wardData.capacity }
            });

            // Create 2 rooms per ward
            for (let r = 1; r <= 2; r++) {
                const roomNum = `W${i+1}-R${r}`;
                const [room] = await Room.findOrCreate({
                    where: { room_number: roomNum, ward_id: ward.id },
                    defaults: { room_number: roomNum, ward_id: ward.id, type: 'Standard' }
                });

                // Create 3 beds per room
                for (let b = 1; b <= 3; b++) {
                    const bedNum = `B${b}`;
                    const statuses = ['Available', 'Occupied', 'Maintenance'];
                    const status = statuses[Math.floor(Math.random() * statuses.length)];
                    await Bed.findOrCreate({
                        where: { bed_number: bedNum, room_id: room.id },
                        defaults: { bed_number: bedNum, room_id: room.id, status: status, daily_charge: wardData.charge }
                    });
                }
            }
        }
        console.log('10 Wards along with Rooms and Beds seeded successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Failed to seed wards:', err);
        process.exit(1);
    }
}

seedWards();
