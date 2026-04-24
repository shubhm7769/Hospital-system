const express = require('express');
const router = express.Router();
const { Ambulance } = require('../models');

// Index - List all ambulances
router.get('/', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    try {
        const ambulances = await Ambulance.findAll({ order: [['id', 'DESC']] });
        res.render('ambulance/index', { 
            title: 'Ambulance Hub', 
            user: req.session.user,
            ambulances 
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Form
router.get('/add', (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    res.render('ambulance/add', { title: 'Register Ambulance', user: req.session.user });
});

// Create
router.post('/add', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    try {
        const { vehicle_number, ambulance_type, model, driver_name, driver_contact, facilities, last_location } = req.body;
        await Ambulance.create({
            vehicle_number,
            ambulance_type,
            model,
            driver_name,
            driver_contact,
            facilities: Array.isArray(facilities) ? facilities : [facilities],
            last_location
        });
        res.redirect('/ambulance');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error creating record');
    }
});

// Edit Form
router.get('/edit/:id', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    try {
        const ambulance = await Ambulance.findByPk(req.params.id);
        if (!ambulance) return res.status(404).send('Ambulance not found');
        res.render('ambulance/edit', { 
            title: 'Update Ambulance', 
            user: req.session.user,
            ambulance 
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Update
router.post('/edit/:id', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    try {
        const { vehicle_number, ambulance_type, model, driver_name, driver_contact, status, facilities, last_location } = req.body;
        await Ambulance.update({
            vehicle_number,
            ambulance_type,
            model,
            driver_name,
            driver_contact,
            status,
            facilities: Array.isArray(facilities) ? facilities : (facilities ? [facilities] : []),
            last_location
        }, { where: { id: req.params.id } });
        res.redirect('/ambulance');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating record');
    }
});

// Delete
router.post('/delete/:id', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    try {
        await Ambulance.destroy({ where: { id: req.params.id } });
        res.redirect('/ambulance');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting record');
    }
});

module.exports = router;
