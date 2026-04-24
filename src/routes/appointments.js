const express = require('express');
const router = express.Router();
const { Appointment, Patient, Doctor } = require('../models');
const { isAuthenticated } = require('../middleware/auth');

// List appointments
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const appointments = await Appointment.findAll({
            include: [Patient, Doctor],
            order: [['appointment_date', 'ASC']]
        });
        res.render('appointments/index', { 
            appointments,
            title: 'Appointments',
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Appointment Page
router.get('/add', isAuthenticated, async (req, res) => {
    try {
        const patients = await Patient.findAll();
        const doctors = await Doctor.findAll();
        res.render('appointments/add', { 
            patients, 
            doctors,
            title: 'Schedule Appointment',
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Create Appointment
router.post('/add', isAuthenticated, async (req, res) => {
    try {
        const { patient_id, doctor_id, appointment_date } = req.body;
        await Appointment.create({ patient_id, doctor_id, appointment_date });
        res.redirect('/appointments');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Update appointment status
router.post('/status/:id', isAuthenticated, async (req, res) => {
    try {
        const { status } = req.body;
        await Appointment.update({ status }, { where: { id: req.params.id } });
        res.redirect('/appointments');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete appointment
router.post('/delete/:id', isAuthenticated, async (req, res) => {
    try {
        await Appointment.destroy({ where: { id: req.params.id } });
        res.redirect('/appointments');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
