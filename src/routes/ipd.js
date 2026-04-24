const express = require('express');
const router = express.Router();
const { Admission, Patient, Bed, Doctor, Room, Ward, Prescription, PrescriptionItem, Medicine } = require('../models');
const { isAuthenticated, isStaff } = require('../middleware/auth');

// Discharge Report Generation
router.get('/report/:id', isAuthenticated, async (req, res) => {
    try {
        const admission = await Admission.findByPk(req.params.id, {
            include: [
                { model: Patient },
                { model: Doctor },
                { model: Bed, include: [{ model: Room, include: [Ward] }] }
            ]
        });

        if (!admission) return res.status(404).send('Admission not found');

        // Fetch prescriptions issued during this stay (or just all for simplicity if stay duration is short)
        const prescriptions = await Prescription.findAll({
            where: { patient_id: admission.patient_id },
            include: [{ model: PrescriptionItem, include: [Medicine] }],
            order: [['createdAt', 'DESC']]
        });

        res.render('ipd/report', { 
            admission, 
            prescriptions,
            title: `Discharge Summary: ${admission.Patient.name}`,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});


// List ALL Admissions
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const admissions = await Admission.findAll({
            include: [Patient, Bed, Doctor]
        });
        res.render('ipd/index', { 
            admissions,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Render Admission Form
router.get('/add', isAuthenticated, isStaff, async (req, res) => {
    try {
        const patients = await Patient.findAll();
        const doctors = await Doctor.findAll();
        const availableBeds = await Bed.findAll({ 
            where: { status: 'Available' },
            include: [Room] 
        });
        res.render('ipd/add', { 
            patients, 
            doctors, 
            beds: availableBeds,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Handle new admission
router.post('/add', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { patient_id, bed_id, doctor_id, initial_diagnosis, notes } = req.body;
        // Create admission
        await Admission.create({
            patient_id, bed_id, doctor_id, initial_diagnosis, notes
        });
        // Update Bed status
        await Bed.update({ status: 'Occupied' }, { where: { id: bed_id } });
        res.redirect('/ipd');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Show Discharge Form
router.get('/discharge/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const admission = await Admission.findByPk(req.params.id, {
            include: [Patient, Bed, Doctor]
        });
        if (!admission || admission.status === 'Discharged') {
            return res.redirect('/ipd');
        }
        res.render('ipd/discharge', { 
            admission, 
            title: `Discharge: ${admission.Patient.name}`,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Process Discharge Patient
router.post('/discharge/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { notes, initial_diagnosis } = req.body;
        const admission = await Admission.findByPk(req.params.id);
        
        if (admission && admission.status === 'Admitted') {
            admission.status = 'Discharged';
            admission.discharge_date = new Date();
            if (notes) admission.notes = notes;
            if (initial_diagnosis) admission.initial_diagnosis = initial_diagnosis;
            await admission.save();
            
            // Free the bed
            await Bed.update({ status: 'Available' }, { where: { id: admission.bed_id } });
            
            // Redirect to discharge report
            return res.redirect(`/ipd/report/${admission.id}`);
        }
        res.redirect('/ipd');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Overview of Wards and Beds
router.get('/wards', isAuthenticated, async (req, res) => {
    try {
        const wards = await Ward.findAll({
            include: [{
                model: Room,
                include: [Bed]
            }]
        });
        res.render('ipd/wards', { 
            wards,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
