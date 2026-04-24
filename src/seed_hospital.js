const { Ward, Room, Bed, Medicine, LabTest } = require('./models');
const sequelize = require('./config/database');
const { ensureDatabaseExists } = require('./config/database');

async function seed() {
    try {
        await ensureDatabaseExists();
        await sequelize.sync({ alter: true });
        console.log('Database synced.');

        // Check if wards already exist
        const count = await Ward.count();
        if (count > 0) {
            console.log('Data already seeded. Skipping.');
            process.exit(0);
        }

        console.log('Seeding initial hospital data...');

        // 1. Create Wards
        const generalWard = await Ward.create({ name: 'General Ward', type: 'General', capacity: 20 });
        const icuWard = await Ward.create({ name: 'Intensive Care Unit', type: 'ICU', capacity: 10 });
        const deluxeWard = await Ward.create({ name: 'Deluxe Wing', type: 'Deluxe', capacity: 5 });

        // 2. Create Rooms & Beds
        // General Ward Rooms
        const gRoom1 = await Room.create({ ward_id: generalWard.id, room_number: 'G-101', type: 'Standard' });
        await Bed.create({ room_id: gRoom1.id, bed_number: 'B-01', daily_charge: 500 });
        await Bed.create({ room_id: gRoom1.id, bed_number: 'B-02', daily_charge: 500 });
        await Bed.create({ room_id: gRoom1.id, bed_number: 'B-03', daily_charge: 500 });

        // ICU Rooms
        const icuRoom1 = await Room.create({ ward_id: icuWard.id, room_number: 'ICU-1', type: 'Critical' });
        await Bed.create({ room_id: icuRoom1.id, bed_number: 'ICU-B1', daily_charge: 5000 });
        const icuRoom2 = await Room.create({ ward_id: icuWard.id, room_number: 'ICU-2', type: 'Critical' });
        await Bed.create({ room_id: icuRoom2.id, bed_number: 'ICU-B2', daily_charge: 5000, status: 'Maintenance' });

        // Deluxe Rooms
        const dRoom1 = await Room.create({ ward_id: deluxeWard.id, room_number: 'D-501', type: 'VIP' });
        await Bed.create({ room_id: dRoom1.id, bed_number: 'D-B1', daily_charge: 3000 });

        // 3. Create initial Medicines
        await Medicine.create({ name: 'Paracetamol 500mg', generic_name: 'Acetaminophen', manufacturer: 'GSK', stock: 500, price: 1.50, expiry_date: '2027-12-31' });
        await Medicine.create({ name: 'Amoxicillin 250mg', generic_name: 'Amoxicillin', manufacturer: 'Pfizer', stock: 200, price: 5.00, expiry_date: '2026-06-30' });
        await Medicine.create({ name: 'Aspirin 75mg', stock: 0, price: 2.00, expiry_date: '2025-01-01' });

        // 4. Create initial Lab Tests
        await LabTest.create({ name: 'Complete Blood Count (CBC)', description: 'Measures different parts of blood.', price: 400 });
        await LabTest.create({ name: 'Lipid Profile', description: 'Measures cholesterol levels.', price: 800 });
        await LabTest.create({ name: 'Chest X-Ray', description: 'Basic radiological scan of the chest.', price: 600 });

        console.log('✅ Seeding completed successfully!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
}

seed();
