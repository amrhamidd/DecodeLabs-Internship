const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerPatient = async (req, res) => {
  try {
    const { firstName, lastName, phone, address, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      phone,
      address,
      email,
      password: hashedPassword,
      role: "patient"
    });

    res.status(201).json({ msg: "Patient registered", user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d"
    });

    res.status(200).json({ msg: "Login successful", token });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
  exports.updateProfilePhoto = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(new AppError("Please upload a profile photo", 400));
    }

    console.log(req.file);

    res.status(200).json({
      status: "success",
      message: "Profile photo uploaded successfully",
    });
  } catch (err) {
    next(err);
  }
};

};
