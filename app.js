const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: "./.env" });

const app = express();

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const medicalRecordRoutes = require("./routes/medicalRecordRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");


app.use(express.json());
app.use(morgan("dev"));


app.use("/api/auth", authRoutes);                  
app.use("/api/admin", adminRoutes);                
app.use("/api/medical-records", medicalRecordRoutes);
app.use("/api/appointments", appointmentRoutes);

// Static folder for images if you have any uploads (optional)
// app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
});

module.exports = app;
