import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import API from "../../api";
import { useNavigate } from "react-router-dom";
import "../../css/editProfile.css";

function Profile() {

  const navigate = useNavigate();

  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    cno: "",
    website: "",
    address: "",
    type: "",
    description: "",
    email: "",
    pwd: "",
    date: ""
  });

  const [errors, setErrors] = useState({}); // ✅ validation

  const [otp, setOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [timer, setTimer] = useState(60);
  const [otpExpired, setOtpExpired] = useState(false);
  const [otpError, setOtpError] = useState("");

  /* LOAD COOKIE DATA */
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      name: Cookies.get("name") || "",
      cno: Cookies.get("phone") || "",
      email: Cookies.get("email") || "",
      pwd: ""
    }));
  }, []);

  /* OTP TIMER */
  useEffect(() => {
    let interval;

    if (showOtpPopup && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0) {
      setOtpExpired(true);
    }

    return () => clearInterval(interval);
  }, [timer, showOtpPopup]);

  /* INPUT CHANGE */
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({ ...errors, [name]: "" }); // ✅ remove error
  };

  /* FILE CHANGE */
  const handleFileChange = (e) => {

    const selected = e.target.files[0];
    setFile(selected);

    if (selected) {
      setPreview(URL.createObjectURL(selected));
    }
  };

  /* ✅ VALIDATION */
  const validateForm = () => {

    let newErrors = {};

    if (!formData.name) {
      newErrors.name = "Company name is required";
    }

    if (!formData.cno) {
      newErrors.cno = "Contact number required";
    } else if (!/^[0-9]{10}$/.test(formData.cno)) {
      newErrors.cno = "Enter valid 10-digit number";
    }

    if (!formData.email) {
      newErrors.email = "Email required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.pwd) {
      newErrors.pwd = "Password required";
    } else if (formData.pwd.length < 6) {
      newErrors.pwd = "Minimum 6 characters";
    }

    if (!formData.type) {
      newErrors.type = "Select company type";
    }

    if (!formData.address) {
      newErrors.address = "Address required";
    }

    if (!formData.date) {
      newErrors.date = "Date required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* SEND OTP */
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) return; // ✅ stop if invalid

    try {

      const res = await API.post("/send-otp", {
        email: formData.email
      });

      setOtp(res.data.otp);
      setEnteredOtp("");
      setShowOtpPopup(true);
      setTimer(60);
      setOtpExpired(false);
      setOtpError("");

    } catch (error) {
      console.error(error);
    }

  };

  /* VERIFY OTP (UNCHANGED) */
  const verifyOtp = async () => {

    if (otpExpired) {
      setOtpError("OTP expired. Please resend OTP.");
      return;
    }

    if (!enteredOtp.trim()) {
      setOtpError("Please enter the OTP");
      return;
    }

    if (Number(enteredOtp.trim()) !== Number(otp)) {
      setOtpError("Invalid OTP");
      return;
    }

    try {

      let logoPath = "";

      if (file) {

        const data = new FormData();
        data.append("logo", file);

        const uploadRes = await API.post("/upload-company", data, {
          headers: { "Content-Type": "multipart/form-data" }
        });

        logoPath = uploadRes.data.company.logoPath;

      }

      const companyData = {
        c_name: formData.name,
        c_phone: formData.cno,
        c_email: formData.email,
        c_pwd: formData.pwd,
        c_website: formData.website,
        c_address: formData.address,
        c_date: formData.date || new Date().toISOString().split("T")[0],
        c_type: formData.type,
        c_description: formData.description,
        c_logo: logoPath || "uploads/default_logo.png"
      };

      await API.post("/companies", companyData);

      alert("Profile Saved Successfully");
      setShowOtpPopup(false);
      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Error occurred");
    }
  };

  /* RESEND OTP (UNCHANGED) */
  const resendOtp = async () => {

    try {

      const res = await API.post("/send-otp", {
        email: formData.email
      });

      setOtp(res.data.otp);
      setTimer(60);
      setOtpExpired(false);
      setOtpError("");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="company-profile-container">
      <h2 className="title">Company Profile</h2>

      <form className="profile-form" onSubmit={handleSubmit}>

        {/* Row 1 */}
        <div className="form-row">
          <div className="form-group">
            <label>Company Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} />
            {errors.name && <small style={{ color: "red" }}>{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>Contact Number</label>
            <input type="text" name="cno" value={formData.cno} onChange={handleChange} />
            {errors.cno && <small style={{ color: "red" }}>{errors.cno}</small>}
          </div>
        </div>

        {/* Row 2 */}
        <div className="form-row">
          <div className="form-group">
            <label>Website</label>
            <input type="text" name="website" value={formData.website} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} />
            {errors.address && <small style={{ color: "red" }}>{errors.address}</small>}
          </div>
        </div>

        {/* Row 3 */}
        <div className="form-row">
          <div className="form-group">
            <label>Company Type</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="">Select Type</option>
              <option>IT Services</option>
              <option>Finance</option>
              <option>Education</option>
              <option>Healthcare</option>
              <option>Manufacturing</option>
              <option>Marketing</option>
              <option>Software</option>
            </select>
            {errors.type && <small style={{ color: "red" }}>{errors.type}</small>}
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} />
            {errors.date && <small style={{ color: "red" }}>{errors.date}</small>}
          </div>
        </div>

        {/* Row 4 */}
        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
            {errors.email && <small style={{ color: "red" }}>{errors.email}</small>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" name="pwd" value={formData.pwd} onChange={handleChange} />
            {errors.pwd && <small style={{ color: "red" }}>{errors.pwd}</small>}
          </div>
        </div>

        {/* Description */}
        <div className="form-row">
          <div className="form-group" style={{ flex: 1 }}>
            <label>Company Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} />
          </div>
        </div>

        {/* Image */}
        <div className="form-row profile-image-row">
          <div className="form-group">
            <label>Upload Logo</label>
            <input type="file" onChange={handleFileChange} required/>
          </div>

          <div className="form-group preview-container">
            {preview && (
              <div className="profile-image-preview">
                <img src={preview} alt="Logo Preview" />
              </div>
            )}
          </div>
        </div>

        <button type="submit" className="save-btn">
          Save Profile
        </button>
      </form>

      {/* OTP POPUP (UNCHANGED) */}
      {showOtpPopup && (
        <div className="otp-popup">
          <div className="otp-box">

            <h3>Email Verification</h3>

            <p>
              Enter the OTP sent to <strong>{formData.email}</strong>
            </p>

            <input
              type="text"
              value={enteredOtp}
              onChange={(e) => setEnteredOtp(e.target.value)}
            />

            {otpError && <p style={{ color: "red" }}>{otpError}</p>}

            <button onClick={verifyOtp}>Verify OTP</button>

            {timer === 0 && (
              <button onClick={resendOtp}>Resend OTP</button>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;