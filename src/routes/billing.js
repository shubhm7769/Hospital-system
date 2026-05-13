const express = require('express');
const router = express.Router();
const { Billing, Patient, BillingItem } = require('../models');
const { isAuthenticated, isStaff } = require('../middleware/auth');
const sequelize = require('../config/database');

// List Billing
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const bills = await Billing.findAll({
            include: [Patient, BillingItem]
        });
        res.render('billing/index', { 
            bills,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Generate Bill Page
router.get('/generate/:patient_id', isAuthenticated, isStaff, async (req, res) => {
    try {
        const patient = await Patient.findByPk(req.params.patient_id);
        res.render('billing/generate', { 
            patient,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Create Bill
router.post('/generate', isAuthenticated, isStaff, async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        const { patient_id, payment_method, item_description, item_amount } = req.body;

        const bill = await Billing.create({
            patient_id,
            payment_method,
            // Fallback for legacy fields
            consultation_fees: 0,
            treatment_charges: 0,
            medicine_charges: 0
        }, { transaction });

        if (Array.isArray(item_description)) {
            const items = item_description.map((desc, index) => ({
                billing_id: bill.id,
                description: desc,
                amount: item_amount[index] || 0
            })).filter(item => item.description.trim() !== '');

            if (items.length > 0) {
                await BillingItem.bulkCreate(items, { transaction });
            }
        } else if (item_description && item_description.trim() !== '') {
            await BillingItem.create({
                billing_id: bill.id,
                description: item_description,
                amount: item_amount || 0
            }, { transaction });
        }

        await transaction.commit();
        res.redirect('/billing');
    } catch (err) {
        await transaction.rollback();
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

// View Bill
router.get('/view/:id', isAuthenticated, async (req, res) => {
    try {
        const bill = await Billing.findByPk(req.params.id, {
            include: [Patient, BillingItem]
        });
        if (!bill) return res.status(404).send('Bill Not Found');
        res.render('billing/view', { 
            bill,
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete Bill
router.get('/delete/:id', isAuthenticated, isStaff, async (req, res) => {
    try {
        await Billing.destroy({ where: { id: req.params.id } });
        res.redirect('/billing');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
