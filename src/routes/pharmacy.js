const express = require('express');
const router = express.Router();
const { Medicine, Prescription, PrescriptionItem, Patient, Doctor } = require('../models');
const { isAuthenticated, isStaff } = require('../middleware/auth');

// ======== MEDICINES ========

// List Medicines
router.get('/medicines', isAuthenticated, async (req, res) => {
    try {
        const medicines = await Medicine.findAll();
        res.render('pharmacy/medicines', { 
            medicines,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Pharmacy Insights
router.get('/insights', isAuthenticated, async (req, res) => {
    try {
        const { Op } = require('sequelize');
        const sixtyDaysFromNow = new Date();
        sixtyDaysFromNow.setDate(sixtyDaysFromNow.getDate() + 60);

        const [expiringSoon, lowStock, allMeds] = await Promise.all([
            Medicine.findAll({ where: { expiry_date: { [Op.lte]: sixtyDaysFromNow, [Op.gt]: new Date() } } }),
            Medicine.findAll({ where: { stock: { [Op.lt]: 10 } } }),
            Medicine.findAll()
        ]);

        const totalValue = allMeds.reduce((sum, med) => sum + (Number(med.price) * med.stock), 0);

        res.render('pharmacy/insights', {
            expiringSoon,
            lowStock,
            totalValue: totalValue.toFixed(2),
            totalItems: allMeds.length,
            user: req.session.user,
            title: 'Pharmacy Insights'
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Render Add Medicine Form
router.get('/medicines/add', isAuthenticated, isStaff, (req, res) => {
    res.render('pharmacy/add_medicine', { 
        user: req.session.user
    });
});

// Add Medicine
router.post('/medicines/add', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { name, generic_name, manufacturer, expiry_date, stock, price } = req.body;
        await Medicine.create({ name, generic_name, manufacturer, expiry_date, stock, price });
        res.redirect('/pharmacy/medicines');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Render Edit Medicine Form
router.get('/medicines/edit/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const medicine = await Medicine.findByPk(req.params.id);
        if (!medicine) return res.status(404).send('Medicine not found');
        res.render('pharmacy/edit_medicine', { 
            medicine,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Update Medicine
router.post('/medicines/edit/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const { name, generic_name, manufacturer, expiry_date, stock, price } = req.body;
        await Medicine.update(
            { name, generic_name, manufacturer, expiry_date, stock, price },
            { where: { id: req.params.id } }
        );
        res.redirect('/pharmacy/medicines');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});


// ======== PRESCRIPTIONS ========

// List all prescriptions
router.get('/prescriptions', isAuthenticated, async (req, res) => {
    try {
        const prescriptions = await Prescription.findAll({
            include: [Patient, Doctor, {
                model: PrescriptionItem,
                include: [Medicine]
            }]
        });
        res.render('pharmacy/prescriptions', { 
            prescriptions,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Form to add prescription - typically for doctors
router.get('/prescriptions/add', isAuthenticated, async (req, res) => {
    try {
        const patients = await Patient.findAll();
        const doctors = await Doctor.findAll();
        const medicines = await Medicine.findAll({ where: { stock: { [require('sequelize').Op.gt]: 0 } } });
        res.render('pharmacy/add_prescription', { 
            patients, 
            doctors, 
            medicines,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Handle adding prescription
router.post('/prescriptions/add', isAuthenticated, async (req, res) => {
    try {
        const { patient_id, doctor_id, notes, medicine_ids, dosages, quantities } = req.body;
        // Create main prescription
        const prescription = await Prescription.create({ patient_id, doctor_id, notes });
        
        // Ensure arrays are parsed correctly
        let meds = Array.isArray(medicine_ids) ? medicine_ids : [medicine_ids];
        let dosgs = Array.isArray(dosages) ? dosages : [dosages];
        let qties = Array.isArray(quantities) ? quantities : [quantities];

        for (let i = 0; i < meds.length; i++) {
            if (meds[i]) {
                await PrescriptionItem.create({
                    prescription_id: prescription.id,
                    medicine_id: meds[i],
                    dosage: dosgs[i] || 'As directed',
                    quantity: qties[i] || 1
                });
                // Deduct stock
                const med = await Medicine.findByPk(meds[i]);
                if (med) {
                    med.stock -= (qties[i] || 1);
                    await med.save();
                }
            }
        }
        res.redirect('/pharmacy/prescriptions');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
