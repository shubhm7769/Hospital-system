const express = require('express');
const router = express.Router();
const { Insurance, Patient } = require('../models');

// Middleware to check if user is logged in
const isAuthenticated = (req, res, next) => {
    if (req.session.user) return next();
    res.redirect('/login');
};

// List all insurance policies
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const policies = await Insurance.findAll({
            include: [{ model: Patient }],
            order: [['expiry_date', 'ASC']]
        });
        res.render('insurance/index', {
            title: 'Insurance Management',
            user: req.session.user,
            policies
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add new policy form
router.get('/add', isAuthenticated, async (req, res) => {
    try {
        const patients = await Patient.findAll({ order: [['name', 'ASC']] });
        res.render('insurance/add', {
            title: 'Add Insurance Policy',
            user: req.session.user,
            patients
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Create policy
router.post('/add', isAuthenticated, async (req, res) => {
    try {
        const { policy_type, policy_number, provider, coverage_amount, premium_amount, expiry_date, status, patient_id, asset_name, remarks } = req.body;
        await Insurance.create({
            policy_type,
            policy_number,
            provider,
            coverage_amount,
            premium_amount,
            expiry_date,
            status,
            patient_id: patient_id || null,
            asset_name: asset_name || null,
            remarks
        });
        res.redirect('/insurance');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Edit policy form
router.get('/edit/:id', isAuthenticated, async (req, res) => {
    try {
        const policy = await Insurance.findByPk(req.params.id);
        const patients = await Patient.findAll({ order: [['name', 'ASC']] });
        if (!policy) return res.status(404).send('Policy not found');
        res.render('insurance/edit', {
            title: 'Edit Insurance Policy',
            user: req.session.user,
            policy,
            patients
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Update policy
router.post('/edit/:id', isAuthenticated, async (req, res) => {
    try {
        const { policy_type, policy_number, provider, coverage_amount, premium_amount, expiry_date, status, patient_id, asset_name, remarks } = req.body;
        await Insurance.update({
            policy_type,
            policy_number,
            provider,
            coverage_amount,
            premium_amount,
            expiry_date,
            status,
            patient_id: patient_id || null,
            asset_name: asset_name || null,
            remarks
        }, {
            where: { id: req.params.id }
        });
        res.redirect('/insurance');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete policy
router.get('/delete/:id', isAuthenticated, async (req, res) => {
    try {
        await Insurance.destroy({ where: { id: req.params.id } });
        res.redirect('/insurance');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
