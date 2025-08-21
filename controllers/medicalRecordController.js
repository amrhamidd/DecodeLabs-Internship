const MedicalRecord = require('../models/medicalRecordModel');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

exports.getAllRecords = catchAsync(async (req, res) => {
    const records = await MedicalRecord.find().populate('patient doctor');
    res.status(200).json({ status: 'success', results: records.length, data: records });
});

exports.createOrUpdateRecord = catchAsync(async (req, res, next) => {
    if (req.user.role !== 'doctor') {
        return next(new AppError('Only doctors can edit records', 403));
    }
    const { patientId, diagnosis, prescription, notes } = req.body;
    let record = await MedicalRecord.findOne({ patient: patientId });

    if (record) {
        record.diagnosis = diagnosis;
        record.prescription = prescription;
        record.notes = notes;
        record.doctor = req.user._id;
        await record.save();
    } else {
        record = await MedicalRecord.create({
            patient: patientId,
            doctor: req.user._id,
            diagnosis,
            prescription,
            notes
        });
    }

    res.status(200).json({ status: 'success', data: record });
});
