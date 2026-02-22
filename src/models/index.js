const User = require('./User');
const Patient = require('./Patient');
const Doctor = require('./Doctor');
const Appointment = require('./Appointment');
const Billing = require('./Billing');

// Relationships
Patient.hasMany(Appointment, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
Appointment.belongsTo(Patient, { foreignKey: 'patient_id' });

Doctor.hasMany(Appointment, { foreignKey: 'doctor_id', onDelete: 'CASCADE' });
Appointment.belongsTo(Doctor, { foreignKey: 'doctor_id' });

Patient.hasMany(Billing, { foreignKey: 'patient_id', onDelete: 'CASCADE' });
Billing.belongsTo(Patient, { foreignKey: 'patient_id' });

module.exports = {
    User,
    Patient,
    Doctor,
    Appointment,
    Billing
};
