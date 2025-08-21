const Admin = require('../models/adminModel');
const User = require('../models/userModel');
const catchAsync = require('../utils/catchAsync');

exports.createUserByAdmin = catchAsync(async (req, res) => {
    const { name, email, password, role } = req.body;
    if (!['doctor', 'admin'].includes(role)) {
        return res.status(400).json({ message: 'Role must be doctor or admin' });
    }

    let newUser;
    if (role === 'admin') {
        newUser = await Admin.create({ name, email, password });
    } else {
        newUser = await User.create({ name, email, password, role: 'doctor' });
    }

    res.status(201).json({ status: 'success', data: newUser });
});
