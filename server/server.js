require("dotenv").config();
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const connectDB = require("./config/db");

const Student = require("./models/Student");
const homeStatusRoutes = require("./routes/homeStatusRoutes");
const contactRoutes = require("./routes/contactRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const loginRoutes = require("./routes/loginRoutes");
const adminDashboardRoutes = require("./routes/Admin/adminDashboardRoutes");
const adminInternshipRoutes = require("./routes/Admin/adminInternshipRoutes");
const adminStudentRoutes = require("./routes/Admin/adminstudentRoutes");
const adminCompanyRoutes = require("./routes/Admin/adminCompanyRoutes");
const adminFeedbackRoutes = require("./routes/Admin/adminFeedbackRoutes");
const studentProfileRoutes = require("./routes/Students/studentProfileRoutes");
const internshipRoutes = require("./routes/internshipRoutes");
const companyRoutes = require("./routes/companyRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");
const applicationReportRoutes = require("./routes/applicationReportRoutes");
const studentReportRoutes = require("./routes/studentReportRoutes");
const changePasswordRoutes = require("./routes/changePasswordRoutes");
const CompanyReportRoutes = require("./routes/companyReportRoutes");
const emailOptSendRoutes = require("./routes/EmailOtpSendRoutes");
const forgotPasswordRoutes = require("./routes/forgotPasswordRoutes");
const PaymentRoutes = require("./routes/payRoutes");

// Connect MongoDB
connectDB();

const app = express();

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);

// Middleware
app.use(express.json());

// Routes
app.use("/api/stats", homeStatusRoutes);
app.use("/api", contactRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/auth", loginRoutes);
app.use("/api/admin", adminDashboardRoutes);
app.use("/api/admin/internships", adminInternshipRoutes);
app.use("/api/admin/students", adminStudentRoutes);
app.use("/api/admin/companies", adminCompanyRoutes);
app.use("/api/admin/feedback", adminFeedbackRoutes);
app.use("/api/student", studentProfileRoutes);
app.use("/api/internships", internshipRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", applicationReportRoutes);
app.use("/api", studentReportRoutes);
app.use("/api", changePasswordRoutes);
app.use("/api", CompanyReportRoutes);
app.use("/api", emailOptSendRoutes);
app.use("/api/auth", forgotPasswordRoutes);
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/payment", PaymentRoutes);

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Serve uploaded files
app.use("/uploads", express.static(uploadDir));

// Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const safeName = file.originalname.replace(/\s+/g, "_");

    cb(null, `${timestamp}-${safeName}`);
  },
});

const upload = multer({
  storage,
});

// STUDENT REGISTER API
app.post("/api/students/register", async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.json(student);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// PROFILE IMAGE UPLOAD
app.post(
  "/api/upload/profile",
  upload.single("profileImage"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        error: "No file uploaded",
      });
    }

    const relativePath = `uploads/${req.file.filename}`;

    res.json({
      filePath: relativePath,
    });
  }
);

// RESUME UPLOAD
app.post(
  "/api/upload/resume",
  upload.single("resume"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        error: "No file uploaded",
      });
    }

    const filePath = `uploads/${req.file.filename}`;

    res.json({
      filePath,
    });
  }
);

// COMPANY LOGO UPLOAD
app.post(
  "/api/upload-company",
  upload.single("logo"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        error: "No file uploaded",
      });
    }

    const logoPath = `uploads/${req.file.filename}`;

    res.json({
      company: {
        logoPath: logoPath,
      },
    });
  }
);

// START SERVER
const PORT = process.env.PORT || 5001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});