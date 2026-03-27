const express = require("express");
const router = express.Router();
const Student = require("../../models/Student");
const Application = require("../../models/Application"); // ✅ ADD THIS
const bcrypt = require("bcrypt");


/* ===============================
GET STUDENT BY ID
=============================== */
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* ===============================
SAVE (INSERT / UPDATE PROFILE)
=============================== */
router.post("/save", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      phone,
      address,
      gender,
      dob,
      profileImage,
    } = req.body;

    const fullName = firstName + " " + lastName;

    // ✅ Validation
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    let student = await Student.findOne({ s_email: email });

    if (student) {
      // 🔄 UPDATE
      student.s_fullname = fullName;
      student.s_phone = phone;
      student.s_address = address;
      student.s_gender = gender;
      student.s_dob = dob;
      student.s_profileImage = profileImage;

      // 🔐 Hash password only if updated
      if (password) {
        const salt = await bcrypt.genSalt(10);
        student.s_pwd = await bcrypt.hash(password, salt);
      }

      await student.save();
      return res.json({ message: "Profile updated successfully" });
    }

    // ❗ INSERT CASE
    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newStudent = new Student({
      s_fullname: fullName,
      s_email: email,
      s_pwd: hashedPassword,
      s_phone: phone,
      s_address: address,
      s_gender: gender,
      s_dob: dob,
      s_profileImage: profileImage,
    });

    await newStudent.save();

    res.json({ message: "Profile created successfully" });

  } catch (err) {
    console.error("SAVE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ===============================
UPDATE STUDENT BY ID
=============================== */
router.put("/:id", async (req, res) => {
  try {
    let updatedData = { ...req.body };

    // 🔐 HASH PASSWORD IF PRESENT
    if (req.body.s_pwd) {
      const salt = await bcrypt.genSalt(10);
      updatedData.s_pwd = await bcrypt.hash(req.body.s_pwd, salt);
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Profile updated successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ===============================
DELETE STUDENT + APPLICATIONS
=============================== */
router.delete("/:id", async (req, res) => {
  try {
    const studentId = req.params.id;

    // 🔥 DELETE APPLICATIONS FIRST
    await Application.deleteMany({ student: studentId });

    // 🔥 DELETE STUDENT
    const deletedStudent = await Student.findByIdAndDelete(studentId);

    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student and applications deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;