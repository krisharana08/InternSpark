import React, { useState, useEffect } from "react";
import API from "../../api";
import "../../css/StudentProfile.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function StudentProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    gender: "",
    dob: "",
    profileImage: null,
    imagePreview: null,
  });

  const [errors, setErrors] = useState({});

  const [otp, setOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile({ ...profile, [name]: value });

    // remove error when typing
    setErrors({ ...errors, [name]: "" });
  };

  // Image upload (UNCHANGED)
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profileImage", file);

    try {
      const res = await axios.post(
        "https://internspark-backend.onrender.com/api/upload/profile",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setProfile({
        ...profile,
        profileImage: res.data.filePath,
        imagePreview: `https://internspark-backend.onrender.com/${res.data.filePath}`,
      });
    } catch (err) {
      console.error("Image upload failed:", err);
      alert("Image upload failed");
    }
  };

  // ✅ VALIDATION
  const validateForm = () => {
    let newErrors = {};

    if (!profile.firstName || !/^[A-Za-z]+$/.test(profile.firstName)) {
      newErrors.firstName = "Only letters allowed";
    }

    if (!profile.lastName || !/^[A-Za-z]+$/.test(profile.lastName)) {
      newErrors.lastName = "Only letters allowed";
    }

    if (!profile.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      newErrors.email = "Invalid email";
    }

    if (!profile.password) {
      newErrors.password = "Password is required";
    } else if (profile.password.length < 6) {
      newErrors.password = "Min 6 characters";
    } else if (!/[A-Z]/.test(profile.password)) {
      newErrors.password = "1 uppercase required";
    } else if (!/[a-z]/.test(profile.password)) {
      newErrors.password = "1 lowercase required";
    } else if (!/[0-9]/.test(profile.password)) {
      newErrors.password = "1 number required";
    } else if (!/[!@#$%^&*]/.test(profile.password)) {
      newErrors.password = "1 special char required";
    }

    if (!profile.phone) {
      newErrors.phone = "Phone is required";
    } else if (!/^[0-9]{10}$/.test(profile.phone)) {
      newErrors.phone = "Enter 10-digit number";
    }

    if (!profile.gender) {
      newErrors.gender = "Select gender";
    }

    if (!profile.dob) {
      newErrors.dob = "DOB required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit (OTP SAME)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const res = await API.post("/send-otp", { email: profile.email });
      setOtp(res.data.otp);
      setShowOtpPopup(true);
      setTimer(60);
      setCanResend(false);
    } catch (error) {
      console.error(error);
      alert("Error sending OTP");
    }
  };

  // Timer (UNCHANGED)
  useEffect(() => {
    if (!showOtpPopup) return;

    if (timer === 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, showOtpPopup]);

  // OTP verify (UNCHANGED)
  const verifyOtp = async () => {

    if (Number(enteredOtp) !== Number(otp)) {
      alert("Invalid OTP");
      return;
    }

    if (!profile.password) {
      alert("Password is required");
      return;
    }

    try {
      await API.post("/student/save", profile);
      alert("Profile saved successfully!");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Error saving profile");
    }
  };

  // Resend OTP (UNCHANGED)
  const resendOtp = async () => {
    try {
      const res = await API.post("/send-otp", { email: profile.email });
      setOtp(res.data.otp);
      setTimer(60);
      setCanResend(false);
      setEnteredOtp("");
      alert("OTP resent successfully");
    } catch (error) {
      console.error(error);
      alert("Error resending OTP");
    }
  };

  return (
    <div className="student-profile-container">
      <h2 className="title">Student Profile</h2>

      <div className="profile-content">
        <form className="profile-form" onSubmit={handleSubmit}>

          {/* First + Last */}
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="firstName" value={profile.firstName} onChange={handleChange} />
              {errors.firstName && <small style={{ color: "red" }}>{errors.firstName}</small>}
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" value={profile.lastName} onChange={handleChange} />
              {errors.lastName && <small style={{ color: "red" }}>{errors.lastName}</small>}
            </div>
          </div>

          {/* Email + Password */}
          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={profile.email} onChange={handleChange} />
              {errors.email && <small style={{ color: "red" }}>{errors.email}</small>}
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={profile.password} onChange={handleChange} />
              {errors.password && <small style={{ color: "red" }}>{errors.password}</small>}
            </div>
          </div>

          {/* Phone + Gender */}
          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input type="text" name="phone" value={profile.phone} onChange={handleChange} />
              {errors.phone && <small style={{ color: "red" }}>{errors.phone}</small>}
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={profile.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
              {errors.gender && <small style={{ color: "red" }}>{errors.gender}</small>}
            </div>
          </div>

          {/* Address + DOB */}
          <div className="form-row">
            <div className="form-group">
              <label>Address</label>
              <input type="text" name="address" value={profile.address} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="dob" value={profile.dob} onChange={handleChange} />
              {errors.dob && <small style={{ color: "red" }}>{errors.dob}</small>}
            </div>
          </div>

          {/* Image */}
          <div className="form-row profile-image-row">
            <div className="form-group">
              <label>Profile Image</label>
              <input type="file" onChange={handleImageChange} required/>
            </div>

            {profile.imagePreview && (
              <div className="profile-image-preview">
                <img src={profile.imagePreview} alt="Preview" />
              </div>
            )}
          </div>

          <button type="submit" className="save-btn">Save</button>
        </form>
      </div>

      {/* OTP SAME */}
      {showOtpPopup && (
        <div className="otp-popup">
          <div className="otp-box">
            <h3>Email Verification</h3>

            <p>Enter the OTP sent to <strong>{profile.email}</strong></p>

            <input
              type="text"
              placeholder="Enter OTP"
              value={enteredOtp}
              onChange={(e) => setEnteredOtp(e.target.value)}
              disabled={timer === 0}
            />

            <div>
              {timer > 0 ? <span>Expires in {timer}s</span> : <span>OTP Expired</span>}
            </div>

            <button onClick={verifyOtp} disabled={timer === 0}>Verify</button>

            {timer === 0 && (
              <button onClick={resendOtp}>Resend OTP</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentProfile;