const Appointment = require('../models/appointmentModel');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

exports.createAppointment = catchAsync(async (req, res, next) => {
    if (req.user.role !== 'patient') {
        return next(new AppError('Only patients can create appointments', 403));
    }

    const { doctorId, date } = req.body;
    const taken = await Appointment.findOne({ date: new Date(date) });
    if (taken) return next(new AppError('Date already taken', 400));

    const appointment = await Appointment.create({
        patient: req.user._id,
        doctor: doctorId,
        date: new Date(date)
    });

    res.status(201).json({ status: 'success', data: appointment });
});

exports.getAppointments = catchAsync(async (req, res, next) => {
    if (!['doctor', 'admin'].includes(req.user.role)) {
        return next(new AppError('Only doctors and admins can view appointments', 403));
    }
    const appointments = await Appointment.find().populate('patient doctor');
    res.status(200).json({ status: 'success', data: appointments });
});
