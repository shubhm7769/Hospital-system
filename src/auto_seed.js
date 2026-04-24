const { Ward, Room, Bed, Medicine, LabTest } = require('./models');

async function autoSeed() {
    try {
        // 1. Seed Wards, Rooms, and Beds
        const wards = [
            { name: 'Cardiology Ward (General)', type: 'General', capacity: 50, charge: 1500 },
            { name: 'Neurology Ward (Private)', type: 'Semi-Private', capacity: 30, charge: 3500 },
            { name: 'Orthopedics ICU', type: 'ICU', capacity: 20, charge: 8000 },
            { name: 'Pediatrics NICU', type: 'NICU', capacity: 20, charge: 10000 },
            { name: 'Maternity Ward (Deluxe)', type: 'Deluxe', capacity: 40, charge: 5000 },
            { name: 'Oncology Ward (General)', type: 'General', capacity: 30, charge: 2000 },
            { name: 'General Surgery Ward', type: 'General', capacity: 50, charge: 1200 },
            { name: 'Emergency Observation Ward', type: 'Semi-Private', capacity: 30, charge: 3000 },
            { name: 'Psychiatry Ward', type: 'Deluxe', capacity: 20, charge: 4500 },
            { name: 'Burn ICU', type: 'ICU', capacity: 20, charge: 9000 }
        ];

        console.log('🌱 Scaling up Wards, Rooms, and Beds...');
        for (let i = 0; i < wards.length; i++) {
            const wardData = wards[i];
            const [ward] = await Ward.findOrCreate({ 
                where: { name: wardData.name },
                defaults: { type: wardData.type, capacity: wardData.capacity }
            });

            // Increase to 10 rooms per ward
            for (let r = 1; r <= 10; r++) {
                const roomNum = `W${i+1}-R${r}`;
                const [room] = await Room.findOrCreate({ 
                    where: { room_number: roomNum, ward_id: ward.id },
                    defaults: { type: 'Standard' }
                });

                // Increase to 5 beds per room -> Total 500 beds
                for (let b = 1; b <= 5; b++) {
                    const bedNum = `B${b}`;
                    await Bed.findOrCreate({
                        where: { bed_number: bedNum, room_id: room.id },
                        defaults: {
                            status: ['Available', 'Occupied', 'Maintenance'][Math.floor(Math.random() * 3)],
                            daily_charge: wardData.charge
                        }
                    });
                }
            }
        }
        console.log('✅ Scaled to 500 total beds.');

        // 2. Seed Medicines (Target: 150)
        const medCount = await Medicine.count();
        if (medCount < 150) {
            console.log(`🌱 Seeding more medicines (current: ${medCount}, target: 150)...`);
            
            // Base medicines
            const baseMeds = [
                { name: 'Paracetamol 500mg', generic_name: 'Acetaminophen', manufacturer: 'GSK', stock: 500, price: 5.00, expiry_date: '2027-12-31' },
                { name: 'Amoxicillin 250mg', generic_name: 'Amoxicillin', manufacturer: 'Pfizer', stock: 200, price: 5.00, expiry_date: '2026-06-30' },
                { name: 'Aspirin 75mg', generic_name: 'Acetylsalicylic acid', manufacturer: 'Bayer', stock: 300, price: 2.00, expiry_date: '2025-01-01' },
                { name: 'Ibuprofen 400mg', generic_name: 'Ibuprofen', manufacturer: 'Abbott', stock: 450, price: 3.50, expiry_date: '2026-11-15' },
                { name: 'Omeprazole 20mg', generic_name: 'Omeprazole', manufacturer: 'Dr. Reddy', stock: 150, price: 4.20, expiry_date: '2027-05-20' },
                { name: 'Metformin 500mg', generic_name: 'Metformin Hydrochloride', manufacturer: 'Sun Pharma', stock: 600, price: 2.80, expiry_date: '2028-02-10' },
                { name: 'Atorvastatin 10mg', generic_name: 'Atorvastatin', manufacturer: 'Lupin', stock: 350, price: 6.50, expiry_date: '2026-08-25' },
                { name: 'Amlodipine 5mg', generic_name: 'Amlodipine Besylate', manufacturer: 'Cipla', stock: 400, price: 1.90, expiry_date: '2027-03-12' },
                { name: 'Cetirizine 10mg', generic_name: 'Cetirizine Hydrochloride', manufacturer: 'Zydus', stock: 500, price: 1.20, expiry_date: '2026-09-30' },
                { name: 'Pantoprazole 40mg', generic_name: 'Pantoprazole Sodium', manufacturer: 'Alkem', stock: 250, price: 4.50, expiry_date: '2027-07-18' }
            ];

            for (const m of baseMeds) {
                await Medicine.findOrCreate({ where: { name: m.name }, defaults: m });
            }

            const currentCount = await Medicine.count();
            const needed = 150 - currentCount;
            if (needed > 0) {
                const extraMeds = [];
                for (let i = 1; i <= needed; i++) {
                    const id = currentCount + i;
                    extraMeds.push({
                        name: `Medicine-${id} ${[250, 500, 650][i % 3]}mg`,
                        generic_name: `Compound-${id}`,
                        manufacturer: ['PharmaCorp', 'HealthLine', 'MediGen'][i % 3],
                        stock: Math.floor(Math.random() * 500) + 50,
                        price: (Math.random() * 50 + 5).toFixed(2),
                        expiry_date: '2028-01-01'
                    });
                }
                await Medicine.bulkCreate(extraMeds);
            }
            console.log('✅ Medicines synced to 150.');
        }

        // 3. Seed Lab Tests
        const labCount = await LabTest.count();
        if (labCount === 0) {
            console.log('🌱 Seeding Lab Tests...');
            const tests = [
                { name: 'Complete Blood Count (CBC)', description: 'Measures different parts of blood.', price: 400 },
                { name: 'Lipid Profile', description: 'Measures cholesterol levels.', price: 800 },
                { name: 'Chest X-Ray', description: 'Basic radiological scan of the chest.', price: 600 },
                { name: 'Urine Analysis', description: 'Check for abnormalities in urine.', price: 300 },
                { name: 'Liver Function Test', description: 'Checks liver enzymes.', price: 1200 }
            ];
            for (const t of tests) {
                await LabTest.create(t);
            }
            console.log('✅ Lab Tests seeded.');
        }

    } catch (err) {
        console.error('❌ Auto-seeding failed:', err);
    }
}

module.exports = autoSeed;
