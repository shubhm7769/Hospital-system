const express = require('express');
const router = express.Router();
const { BloodBank } = require('../models');
const { isAuthenticated, isStaff } = require('../middleware/auth');

// View Blood Bank Inventory
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const inventory = await BloodBank.findAll();
        res.render('bloodbank/index', { 
            inventory, 
            title: 'Blood Bank Management',
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Update Blood Bank Stock (Add/Remove)
router.post('/update', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { blood_group, units, action } = req.body;
        const blood = await BloodBank.findOne({ where: { blood_group } });
        
        if (blood) {
            const unitChange = parseInt(units);
            if (action === 'add') {
                blood.units += unitChange;
            } else if (action === 'remove') {
                blood.units = Math.max(0, blood.units - unitChange);
            }
            blood.last_updated = new Date();
            await blood.save();
        }
        
        res.redirect('/bloodbank');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
