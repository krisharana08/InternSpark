import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Cookies from "js-cookie";
import { FaSyncAlt } from "react-icons/fa";
import logo from "../images/simg.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import API from "../api";

function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  const navigate = useNavigate();

  // Generate captcha text
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let result = "";

    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setCaptcha(result);
  };

  // Generate captcha when page loads
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    // ✅ USER TYPE VALIDATION
    if (!userType) {
      setErrorMessage("Please select a user type");
      return;
    }

    // ✅ EMAIL VALIDATION
    if (!email) {
      setErrorMessage("Please enter email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter proper email");
      return;
    }

    // ✅ PASSWORD VALIDATION
    if (!password) {
      setErrorMessage("Please enter password");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setErrorMessage("Must contain 1 uppercase letter");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setErrorMessage("Must contain 1 lowercase letter");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setErrorMessage("Must contain 1 number");
      return;
    }

    if (!/[!@#$%^&*]/.test(password)) {
      setErrorMessage("Must contain 1 special character");
      return;
    }

    // ✅ CAPTCHA VALIDATION
    if (!userCaptcha) {
      setErrorMessage("CAPTCHA is required");
      return;
    }

    if (userCaptcha !== captcha) {
      setErrorMessage("Invalid CAPTCHA");
      generateCaptcha();
      setUserCaptcha("");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
        email,
        password,
        userType
      });

      const { user } = res.data;

      const userSession = {
        _id: user._id,
        email: user.email,
        userType: user.userType
      };

      sessionStorage.setItem("userSession", JSON.stringify(userSession));

      Cookies.set(
        "auth",
        JSON.stringify({
          isLoggedIn: true,
          userType: user.userType,
          email: user.email
        }),
        { expires: 1 }
      );

      if (user.userType === "Admin") navigate("/dashboard");
      else if (user.userType === "Company") navigate("/companyDashboard");
      else if (user.userType === "Student") navigate("/studentDashboard");

    } catch (err) {

      if (err.response) {
        setErrorMessage(err.response.data.message);
      } else {
        setErrorMessage("Server not responding");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ marginTop: "2%" }}
    >
      <div className="card shadow p-4" style={{ width: "500px" }}>
        <form onSubmit={handleLogin}>

          {/* Logo and Title */}
          <div className="text-center mb-4">
            <img
              src={logo}
              alt="logo"
              height="100"
              width="100"
              className="mb-3 rounded-circle"
            />

            <h1 style={{ fontWeight: 700, fontFamily: "Times New Roman" }}>
              Log In
            </h1>
          </div>

          {errorMessage && (
            <div className="alert alert-danger">{errorMessage}</div>
          )}

          {/* Email */}
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* User Type */}
          <div className="mb-3">
            <select
              className="form-control"
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              required
            >
              <option value="" disabled>
                -Select User Type-
              </option>

              <option value="Admin">Admin</option>
              <option value="Company">Company</option>
              <option value="Student">Student</option>
            </select>
          </div>

          {/* CAPTCHA */}
          <div className="mb-3">

            <label className="form-label" >Security Verification</label>

            <div
              className="d-flex justify-content-between align-items-center p-2"
              style={{
                border: "1px solid #ced4da",
                borderRadius: "5px",
                background: "#f8f9fa"
              }}
            >

              <div
                style={{
                  fontWeight: "bold",
                  letterSpacing: "6px",
                  fontSize: "20px",
                  fontFamily: "monospace",
                  transform: "skew(-10deg)",
                  userSelect: "none"
                }}
              >
                {captcha}
              </div>

              <FaSyncAlt
                onClick={generateCaptcha}
                title="Refresh Captcha"
                style={{
                  cursor: "pointer",
                  color: "#0d6efd"
                }}
              />

            </div>

            <input
              type="text"
              className="form-control mt-2"
              placeholder="Enter the text above"
              value={userCaptcha}
              onChange={(e) => setUserCaptcha(e.target.value)}
              required
            />

          </div>

          {/* Links */}
          <div className="d-flex justify-content-between mb-3">
            <Link to="/forgot-password" style={{ color: "blue" }}>
              Forgot Password?
            </Link>

            <Link to="/change-password" style={{ color: "blue" }}>
              Change Password
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default LoginPage;