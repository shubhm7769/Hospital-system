const express = require('express');
const path = require('path');
const session = require('express-session');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const sequelize = require('./config/database');
// Import models index to register all models & associations before sync
require('./models');
const authRoutes = require('./routes/auth');
const patientRoutes = require('./routes/patients');
const doctorRoutes = require('./routes/doctors');
const billingRoutes = require('./routes/billing');
const ipdRoutes = require('./routes/ipd');
const pharmacyRoutes = require('./routes/pharmacy');
const labRoutes = require('./routes/lab');
const vitalRoutes = require('./routes/vitals');
const bloodbankRoutes = require('./routes/bloodbank');
const aiRoutes = require('./routes/ai');
const appointmentRoutes = require('./routes/appointments');




const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../assets')));
app.use(express.static(path.join(__dirname, '../css')));
app.use(express.static(path.join(__dirname, '../js')));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// Routes
app.use('/', authRoutes);
app.use('/patients', patientRoutes);
app.use('/doctors', doctorRoutes);
app.use('/billing', billingRoutes);
app.use('/ipd', ipdRoutes);
app.use('/pharmacy', pharmacyRoutes);
app.use('/lab', labRoutes);
app.use('/vitals', vitalRoutes);
app.use('/bloodbank', bloodbankRoutes);
app.use('/appointments', appointmentRoutes);
app.use('/api/ai', aiRoutes);





app.get('/dashboard', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');

    try {
        const { Patient, Doctor, Admission, Medicine, Billing, BillingItem, Prescription, Bed, BloodBank } = require('./models');
        const { Op } = require('sequelize');

        const todaySearch = new Date();
        todaySearch.setHours(0, 0, 0, 0);

        const [
            patientCount,
            doctorCount,
            admissionCount,
            lowStockMeds,
            totalMeds,
            todayPatients,
            activeBeds,
            totalBeds,
            recentPatients,
            recentPrescriptions,
            bloodInventory
        ] = await Promise.all([
            Patient.count(),
            Doctor.count(),
            Admission.count({ where: { status: 'Admitted' } }),
            Medicine.count({ where: { stock: { [Op.lt]: 10 } } }),
            Medicine.count(),
            Patient.count({ where: { createdAt: { [Op.gte]: todaySearch } } }),
            Bed.count({ where: { status: 'Occupied' } }),
            Bed.count(),
            Patient.findAll({ limit: 5, order: [['createdAt', 'DESC']] }),
            Prescription.findAll({
                limit: 5,
                order: [['createdAt', 'DESC']],
                include: [
                    { model: Patient, attributes: ['name'] },
                    { model: Doctor, attributes: ['name'] }
                ]
            }),
            BloodBank.findAll()
        ]);

        // Financial Metrics
        const bills = await Billing.findAll({ include: [BillingItem] });
        const totalRevenue = bills
            .filter(b => b.payment_status === 'Paid')
            .reduce((sum, b) => sum + Number(b.total_amount || 0), 0);

        const pendingReceivables = bills
            .filter(b => b.payment_status === 'Unpaid')
            .reduce((sum, b) => sum + Number(b.total_amount || 0), 0);

        // Chart Data: Patient Registrations last 7 days
        const last7Days = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            d.setHours(0, 0, 0, 0);
            last7Days.push(d);
        }

        const patientTrend = await Promise.all(last7Days.map(async d => {
            const nextDay = new Date(d);
            nextDay.setDate(d.getDate() + 1);
            return await Patient.count({
                where: {
                    createdAt: {
                        [Op.gte]: d,
                        [Op.lt]: nextDay
                    }
                }
            });
        }));

        res.render('dashboard', {
            user: req.session.user,
            stats: {
                patients: patientCount,
                todayPatients: todayPatients,
                doctors: doctorCount,
                admissions: admissionCount,
                totalMeds: totalMeds,
                lowStock: lowStockMeds,
                revenue: totalRevenue.toFixed(0),
                pending: pendingReceivables.toFixed(0),
                occupancy: totalBeds > 0 ? ((activeBeds / totalBeds) * 100).toFixed(0) : 0,
                totalBeds: totalBeds,
                activeBeds: activeBeds
            },
            recentPatients,
            recentPrescriptions,
            bloodInventory,
            charts: {
                patientTrend: patientTrend,
                labels: last7Days.map(d => d.toLocaleDateString('en-US', { weekday: 'short' }))
            }
        });

    } catch (err) {
        console.error('Dashboard Error:', err);
        res.render('dashboard', {
            user: req.session.user,
            stats: {
                patients: 0,
                todayPatients: 0,
                doctors: 0,
                admissions: 0,
                totalMeds: 0,
                lowStock: 0,
                revenue: "0",
                pending: "0",
                occupancy: 0,
                totalBeds: 0,
                activeBeds: 0
            },
            recentPatients: [],
            recentPrescriptions: [],
            bloodInventory: [],
            charts: {
                patientTrend: [0, 0, 0, 0, 0, 0, 0],
                labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
            }
        });
    }
});

app.get('/instructions', (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    res.render('instructions', { user: req.session.user });
});

app.get('/', (req, res) => {
    res.redirect('/login');
});

// 404 Route
app.use((req, res) => {
    res.status(404).render('login', { error: null }); // Pass error:null to prevent ReferenceError
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('SERVER_ERROR:', err.stack);
    res.status(500).send('Something went wrong on our end. Please try again later.');
});

// Database Sync and Server Start
const { User, BloodBank } = require('./models');
const { ensureDatabaseExists } = require('./config/database');
const mysql = require('mysql2/promise');

(async () => {
    try {
        // Create database if it doesn't exist
        await ensureDatabaseExists();

        // --- DATABASE SELF-HEALING: Drop redundant indexes if near limit ---
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASS || '',
            database: process.env.DB_NAME || 'hospital_db'
        });

        const [tables] = await connection.query('SHOW TABLES');
        const dbName = process.env.DB_NAME || 'hospital_db';
        const tableNames = tables.map(t => Object.values(t)[0]);

        for (const table of tableNames) {
            const [indexes] = await connection.query(`SHOW INDEX FROM \`${table}\``);
            // If table has many indexes, it's likely cluttered with Sequelize duplicates
            if (indexes.length > 40) {
                console.log(`⚠️ Table '${table}' has ${indexes.length} indexes. Cleaning up...`);
                for (const idx of indexes) {
                    if (idx.Key_name !== 'PRIMARY' && !idx.Key_name.includes('PRIMARY')) {
                        try {
                            await connection.query(`ALTER TABLE \`${table}\` DROP INDEX \`${idx.Key_name}\``);
                        } catch (e) {
                            // Skip if index is part of a foreign key that can't be dropped easily
                        }
                    }
                }
            }
        }
        await connection.end();

        // Sync all models (create/alter tables)
        // Using alter:true can be problematic with many foreign keys, so we ensure cleanup first
        await sequelize.sync({ alter: true });
        console.log('✅ All tables synced & updated successfully');

        // Seed default admin user if not present
        const adminExists = await User.findOne({ where: { username: 'admin' } });
        if (!adminExists) {
            await User.create({
                username: 'admin',
                password: 'admin123',
                role: 'admin',
                full_name: 'System Administrator'
            });
            console.log('Default admin created → username: admin  password: admin123');
        }

        // Seed Blood Bank groups if missing
        const bbCount = await BloodBank.count();
        if (bbCount === 0) {
            const groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
            await Promise.all(groups.map(g => BloodBank.findOrCreate({ where: { blood_group: g }, defaults: { units: 10 } })));
            console.log('Blood Bank initialized with default groups');
        }

        // Auto-seed missing data (IPD, Medicine, Lab)
        const autoSeed = require('./auto_seed');
        await autoSeed();

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`✅ Server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('❌ Startup failed:', err.message);
        if (err.message.includes('Too many keys specified')) {
            console.error('💡 TIP: The database has too many indexes. I have added a cleanup routine in server.js to fix this automatically on next run.');
        }
        console.error('Make sure MySQL is running and .env credentials are correct.');
        process.exit(1);
    }
})();

