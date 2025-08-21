const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

const createSendToken = (user, statusCode, res) => {
    const token = signToken(user._id);

    res.status(statusCode).json({
        status: 'success',
        token,
        data: {
            user
        }
    });
};

exports.signup = catchAsync(async (req, res, next) => {
    const { name, email, password, role } = req.body;

    if (!role || !['admin', 'doctor'].includes(role)) {
        return next(new AppError('Invalid or missing role', 400));
    }

    const newUser = await User.create({
        name,
        email,
        password,
        role
    });

    createSendToken(newUser, 201, res);
});

exports.signupPatient = catchAsync(async (req, res, next) => {
    const { name, email, password } = req.body;

    const newUser = await User.create({
        name,
        email,
        password,
        role: 'patient'
    });

    createSendToken(newUser, 201, res);
});

exports.signupAdmin = catchAsync(async (req, res, next) => {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return next(new AppError('Email already in use', 400));
    }

    const newAdmin = await User.create({
        name,
        email,
        password,
        role: 'admin'
    });

    createSendToken(newAdmin, 201, res);
});

exports.login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError('Please provide email and password!', 400));
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return next(new AppError('Incorrect email or password', 401));
    }

    createSendToken(user, 200, res);
});
