const { Ambulance } = require('./models');
const sequelize = require('./config/database');

const seedAmbulances = async () => {
    try {
        await sequelize.sync();
        
        const count = await Ambulance.count();
        if (count > 0) {
            console.log('Ambulances already exist. Skipping seed.');
            process.exit();
        }

        const ambulances = [
            {
                vehicle_number: 'MH-12-HE-1008',
                ambulance_type: 'Cardiac Specialist',
                model: 'Force Traveller (ICU Grade)',
                driver_name: 'Rajesh Kumar',
                driver_contact: '9876543210',
                status: 'Available',
                facilities: 'Oxygen Cylinder,Ventilator,Defibrillator,ECG Monitor,ICU Setup,Emergency Medicines',
                last_location: 'Main Gate Station'
            },
            {
                vehicle_number: 'MH-12-AB-2470',
                ambulance_type: 'ALS',
                model: 'Tata Winger',
                driver_name: 'Suresh Patil',
                driver_contact: '9123456789',
                status: 'On Duty',
                facilities: 'Oxygen Cylinder,Stretcher,First Aid Kit,Emergency Medicines,Suction Machine',
                last_location: 'City Center (In Transit)'
            },
            {
                vehicle_number: 'MH-12-BL-5500',
                ambulance_type: 'Basic',
                model: 'Mahindra Bolero Neo',
                driver_name: 'Amit Shinde',
                driver_contact: '8877665544',
                status: 'Maintenance',
                facilities: 'Stretcher,First Aid Kit,Oxygen Cylinder',
                last_location: 'Service Center'
            }
        ];

        await Ambulance.bulkCreate(ambulances);
        console.log('✅ Successfully seeded 3 ambulances with premium facilities.');
        process.exit();
    } catch (error) {
        console.error('❌ Error seeding ambulances:', error);
        process.exit(1);
    }
};

seedAmbulances();
