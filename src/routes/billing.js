const express = require('express');
const router = express.Router();
const { Billing, Patient } = require('../models');
const { isAuthenticated, isStaff } = require('../middleware/auth');

// List Billing
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const bills = await Billing.findAll({ include: [Patient] });
        res.render('billing/index', { bills });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Generate Bill Page
router.get('/generate/:patient_id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const patient = await Patient.findByPk(req.params.patient_id);
        res.render('billing/generate', { patient });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Create Bill
router.post('/generate', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { patient_id, consultation_fees, treatment_charges, medicine_charges, payment_method } = req.body;
        await Billing.create({
            patient_id,
            consultation_fees,
            treatment_charges,
            medicine_charges,
            payment_method
        });
        res.redirect('/billing');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Mark Paid
router.get('/paid/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        await Billing.update({ payment_status: 'Paid' }, { where: { id: req.params.id } });
        res.redirect('/billing');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
