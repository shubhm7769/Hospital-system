const { Billing, BillingItem, Patient } = require('./src/models');

async function check() {
    const bill = await Billing.findOne({
        include: [Patient, BillingItem]
    });
    console.log('Bill structure keys:', Object.keys(bill.toJSON()));
    if (bill.BillingItems) console.log('Found BillingItems');
    if (bill.billing_items) console.log('Found billing_items');
    process.exit();
}

check();
