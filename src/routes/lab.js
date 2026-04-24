const express = require('express');
const router = express.Router();
const { LabTest, LabReport, Patient, Doctor } = require('../models');
const { isAuthenticated, isStaff } = require('../middleware/auth');

// ======== SINGLE UNIFIED LAB PAGE ========
// All data loaded once, tabs controlled via ?tab= query param

router.get('/', isAuthenticated, async (req, res) => {
    try {
        const [tests, patients, doctors] = await Promise.all([
            LabTest.findAll({ order: [['name', 'ASC']] }),
            Patient.findAll({ order: [['name', 'ASC']] }),
            Doctor.findAll({ order: [['name', 'ASC']] })
        ]);

        const reports = await LabReport.findAll({
            include: [Patient, Doctor, LabTest],
            order: [['createdAt', 'DESC']]
        });

        const stats = {
            totalTests: tests.length,
            pendingReports: reports.filter(r => r.status === 'Pending').length,
            completedReports: reports.filter(r => r.status === 'Completed').length,
            totalReports: reports.length
        };

        const tab = req.query.tab || 'overview';
        res.render('lab/dashboard', { 
            stats, 
            tests, 
            reports, 
            patients, 
            doctors, 
            tab, 
            title: 'Lab Diagnostics',
            user: req.session.user 
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// ======== LAB TESTS CRUD ========

router.post('/tests/add', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { name, description, price } = req.body;
        await LabTest.create({ name, description, price });
        res.redirect('/lab?tab=tests');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

router.post('/tests/delete/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        await LabTest.destroy({ where: { id: req.params.id } });
        res.redirect('/lab?tab=tests');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// ======== LAB REPORTS CRUD ========

router.post('/reports/add', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { patient_id, doctor_id, test_id, result_summary, result_details, status } = req.body;
        await LabReport.create({ 
            patient_id, doctor_id, test_id, 
            result_summary, result_details, 
            status: status || 'Pending' 
        });
        res.redirect('/lab?tab=reports');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

router.post('/reports/update/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { result_summary, result_details, status } = req.body;
        await LabReport.update({ result_summary, result_details, status }, { where: { id: req.params.id } });
        res.redirect('/lab?tab=reports');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

router.post('/reports/delete/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        await LabReport.destroy({ where: { id: req.params.id } });
        res.redirect('/lab?tab=reports');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;

