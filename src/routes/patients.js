const express = require('express');
const router = express.Router();
const { Patient, Admission, Prescription, PrescriptionItem, Medicine, LabReport, LabTest, Vital, Doctor, Bed, Ward, Room } = require('../models');
const { isAuthenticated, isStaff } = require('../middleware/auth');

// Patient 360 Profile
router.get('/profile/:id', isAuthenticated, async (req, res) => {
    try {
        const patient = await Patient.findByPk(req.params.id, {
            include: [
                {
                    model: Admission,
                    include: [Doctor, { model: Bed, include: [{ model: Room, include: [Ward] }] }]
                },
                {
                    model: Prescription,
                    include: [Doctor, { model: PrescriptionItem, include: [Medicine] }]
                },
                {
                    model: LabReport,
                    include: [Doctor, LabTest]
                },
                {
                    model: Vital,
                    order: [['recorded_at', 'DESC']]
                }
            ]
        });

        if (!patient) return res.status(404).send('Patient not found');

        res.render('patients/profile', { 
            patient,
            title: `Profile: ${patient.name}`,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// List Patients
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const patients = await Patient.findAll();
        res.render('patients/index', { 
            patients,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Patient Page
router.get('/add', isAuthenticated, isStaff, (req, res) => {
    res.render('patients/add', { 
        user: req.session.user
    });
});

// Create Patient
router.post('/add', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { name, age, gender, contact, disease, medical_history } = req.body;
        await Patient.create({ name, age, gender, contact, disease, medical_history });
        res.redirect('/patients');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Edit Patient Page
router.get('/edit/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const patient = await Patient.findByPk(req.params.id);
        if (!patient) return res.status(404).send('Patient not found');
        res.render('patients/edit', { 
            patient,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Update Patient
router.post('/edit/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { name, age, gender, contact, disease, medical_history } = req.body;
        await Patient.update(
            { name, age, gender, contact, disease, medical_history },
            { where: { id: req.params.id } }
        );
        res.redirect('/patients');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete Patient
router.get('/delete/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        await Patient.destroy({ where: { id: req.params.id } });
        res.redirect('/patients');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
