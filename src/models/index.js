const User = require('./User');
const Patient = require('./Patient');
const Doctor = require('./Doctor');
const Appointment = require('./Appointment');
const Billing = require('./Billing');
const BillingItem = require('./BillingItem');

const Ward = require('./Ward');
const Room = require('./Room');
const Bed = require('./Bed');
const Admission = require('./Admission');
const Medicine = require('./Medicine');
const Prescription = require('./Prescription');
const PrescriptionItem = require('./PrescriptionItem');
const LabTest = require('./LabTest');
const LabReport = require('./LabReport');
const Vital = require('./Vital');
const BloodBank = require('./BloodBank');
const Insurance = require('./Insurance');
const Ambulance = require('./Ambulance');



// Existing Relationships
Patient.hasMany(Appointment, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
Appointment.belongsTo(Patient, { foreignKey: 'patient_id' });

Doctor.hasMany(Appointment, { foreignKey: 'doctor_id', onDelete: 'CASCADE' });
Appointment.belongsTo(Doctor, { foreignKey: 'doctor_id' });

Patient.hasMany(Billing, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
Billing.belongsTo(Patient, { foreignKey: 'patient_id' });

Billing.hasMany(BillingItem, { foreignKey: 'billing_id', onDelete: 'CASCADE' });
BillingItem.belongsTo(Billing, { foreignKey: 'billing_id' });

// Advanced Features Relationships
// --- Bed & Ward Management ---
Ward.hasMany(Room, { foreignKey: 'ward_id', onDelete: 'CASCADE' });
Room.belongsTo(Ward, { foreignKey: 'ward_id' });

Room.hasMany(Bed, { foreignKey: 'room_id', onDelete: 'CASCADE' });
Bed.belongsTo(Room, { foreignKey: 'room_id' });

// --- Admissions ---
Patient.hasMany(Admission, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
Admission.belongsTo(Patient, { foreignKey: 'patient_id' });

Bed.hasMany(Admission, { foreignKey: 'bed_id', onDelete: 'CASCADE' });
Admission.belongsTo(Bed, { foreignKey: 'bed_id' });

Doctor.hasMany(Admission, { foreignKey: 'doctor_id' });
Admission.belongsTo(Doctor, { foreignKey: 'doctor_id' });

// --- Pharmacy & Prescriptions ---
Patient.hasMany(Prescription, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
Prescription.belongsTo(Patient, { foreignKey: 'patient_id' });

Doctor.hasMany(Prescription, { foreignKey: 'doctor_id' });
Prescription.belongsTo(Doctor, { foreignKey: 'doctor_id' });

Prescription.hasMany(PrescriptionItem, { foreignKey: 'prescription_id', onDelete: 'CASCADE' });
PrescriptionItem.belongsTo(Prescription, { foreignKey: 'prescription_id' });

Medicine.hasMany(PrescriptionItem, { foreignKey: 'medicine_id', onDelete: 'CASCADE' });
PrescriptionItem.belongsTo(Medicine, { foreignKey: 'medicine_id' });

// --- Lab & Diagnostics ---
Patient.hasMany(LabReport, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
LabReport.belongsTo(Patient, { foreignKey: 'patient_id' });

Doctor.hasMany(LabReport, { foreignKey: 'doctor_id' });
LabReport.belongsTo(Doctor, { foreignKey: 'doctor_id' });

LabTest.hasMany(LabReport, { foreignKey: 'test_id', onDelete: 'CASCADE' });
LabReport.belongsTo(LabTest, { foreignKey: 'test_id' });

// --- Vitals ---
Patient.hasMany(Vital, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
Vital.belongsTo(Patient, { foreignKey: 'patient_id' });

// --- Insurance ---
Patient.hasMany(Insurance, { foreignKey: 'patient_id', onDelete: 'SET NULL' });
Insurance.belongsTo(Patient, { foreignKey: 'patient_id' });


module.exports = {
    User,
    Patient,
    Doctor,
    Appointment,
    Billing,
    BillingItem,
    Ward,
    Room,
    Bed,
    Admission,
    Medicine,
    Prescription,
    PrescriptionItem,
    LabTest,
    LabReport,
    Vital,
    BloodBank,
    Insurance,
    Ambulance
};



