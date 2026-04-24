const express = require('express');
const router = express.Router();
const { Doctor } = require('../models');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// List Doctors
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const doctors = await Doctor.findAll();
        res.render('doctors/index', { 
            doctors,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Doctor Page
router.get('/add', isAuthenticated, isAdmin, (req, res) => {
    res.render('doctors/add', { 
        user: req.session.user
    });
});

// Create Doctor
router.post('/add', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { name, specialization, availability } = req.body;
        await Doctor.create({ name, specialization, availability });
        res.redirect('/doctors');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete Doctor
router.get('/delete/:id', isAuthenticated, isAdmin, async (req, res) => {
    try {
        await Doctor.destroy({ where: { id: req.params.id } });
        res.redirect('/doctors');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
