const express = require('express');
const router = express.Router();
const { Vital } = require('../models');
const { isAuthenticated } = require('../middleware/auth');

// Add Vital Reading
router.post('/add', isAuthenticated, async (req, res) => {
    try {
        const { patient_id, blood_pressure, pulse, temperature, spo2, sugar_level, respiratory_rate, weight, height } = req.body;
        await Vital.create({
            patient_id,
            blood_pressure,
            pulse,
            temperature,
            spo2,
            sugar_level,
            respiratory_rate,
            weight,
            height,
            recorded_at: new Date()
        });
        res.redirect(`/patients/profile/${patient_id}`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
