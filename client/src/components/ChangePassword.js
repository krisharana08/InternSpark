import React, { useState, useEffect } from "react";
import API from "../api";
import logo from "../images/simg.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const [otp, setOtp] = useState("");
  const [serverOtp, setServerOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);

  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  /* ==============================
     TIMER LOGIC
  ============================== */
  useEffect(() => {
    let interval;

    if (serverOtp && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }

    return () => clearInterval(interval);
  }, [serverOtp, timer]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* ==============================
     SEND OTP ✅ FIXED
  ============================== */
  const sendOtp = async () => {
    if (!formData.email) {
      setMessage("Please enter email first");
      return;
    }

    try {
      const res = await API.post("/send-otp", {
        email: formData.email
      });

      setServerOtp(res.data.otp);
      setTimer(60);
      setCanResend(false);

      setMessage("OTP sent to your email");
    } catch (error) {
      setMessage("Error sending OTP");
    }
  };

  /* ==============================
     RESEND OTP
  ============================== */
  const resendOtp = async () => {
    try {
      const res = await API.post("/send-otp", {
        email: formData.email
      });

      setServerOtp(res.data.otp);
      setTimer(60);
      setCanResend(false);

      setMessage("OTP resent successfully");
    } catch (error) {
      setMessage("Failed to resend OTP");
    }
  };

  /* ==============================
     VERIFY OTP
  ============================== */
  const verifyOtp = () => {
    if (otp === serverOtp.toString()) {
      setOtpVerified(true);
      setMessage("OTP verified successfully");
    } else {
      setMessage("Invalid OTP");
    }
  };

  /* ==============================
     CHANGE PASSWORD ✅ FIXED
  ============================== */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const session = JSON.parse(sessionStorage.getItem("userSession"));

      const res = await API.post("/change-password", {
        email: formData.email,
        userType: session?.role, // ✅ automatic role
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword
      });

      setMessage(res.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

      // Reset form
      setFormData({
        email: "",
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
      });

      setOtp("");
      setOtpVerified(false);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Error changing password"
      );
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ marginTop: "3%" }}>
      <div className="card shadow-lg p-4" style={{ width: "500px", borderRadius: "12px" }}>

        <div className="text-center mb-4">
          <img src={logo} alt="logo" width="90" height="90" className="rounded-circle mb-2" />
          <h3 style={{ fontWeight: "700" }}>Change Password</h3>
          <p className="text-muted">Verify email and update your password</p>
        </div>

        {message && <div className="alert alert-info">{message}</div>}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          {!otpVerified && (
            <>
              <button type="button" className="btn btn-primary w-100 mb-3" onClick={sendOtp}>
                Send OTP
              </button>

              <div className="mb-3">
                <label>Enter OTP</label>
                <input
                  type="text"
                  className="form-control"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>

              <button type="button" className="btn btn-success w-100 mb-3" onClick={verifyOtp}>
                Verify OTP
              </button>

              {serverOtp && <p className="text-center">Time Remaining: {timer}s</p>}

              {canResend && (
                <button type="button" className="btn btn-warning w-100 mb-3" onClick={resendOtp}>
                  Resend OTP
                </button>
              )}
            </>
          )}

          {otpVerified && (
            <>
              <div className="mb-3">
                <label>Old Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="oldPassword"
                  value={formData.oldPassword}
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>New Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="newPassword"
                  value={formData.newPassword}
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Confirm Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-check mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  onChange={() => setShowPassword(!showPassword)}
                />
                <label className="form-check-label">Show Password</label>
              </div>

              <button className="btn btn-primary w-100">
                Update Password
              </button>
            </>
          )}

        </form>
      </div>
    </div>
  );
}

export default ChangePassword;