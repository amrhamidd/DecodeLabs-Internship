const express = require("express");
const router = express.Router();
const { registerPatient, login } = require("../controllers/userController");

router.post("/signup", registerPatient);
router.post("/login", login);

module.exports = router;
