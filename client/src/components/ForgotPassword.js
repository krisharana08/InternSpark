import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../images/simg.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import API from "../api";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [showOtpPopup, setShowOtpPopup] = useState(false);

  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  /* ==============================
     TIMER LOGIC
  ============================== */
  useEffect(() => {

    let interval;

    if (showOtpPopup && timer > 0) {

      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

    } else if (timer === 0) {

      setCanResend(true);

    }

    return () => clearInterval(interval);

  }, [showOtpPopup, timer]);

  /* ==============================
     SEND OTP
  ============================== */
  const handleSubmit = async (e) => {

    e.preventDefault();

    setErrorMessage("");
    setMessage("");

    try {

      setLoading(true);

      // CHECK EMAIL EXISTS
      await API.post("/auth/forgot-password", { email });

      // SEND OTP
      const res = await API.post("/send-otp", { email });

      setOtp(res.data.otp);
      setShowOtpPopup(true);

      setTimer(60);
      setCanResend(false);

      setMessage("Verification code sent to your email");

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

  /* ==============================
     RESEND OTP
  ============================== */
  const resendOtp = async () => {

    try {

      const res = await API.post("/send-otp", { email });

      setOtp(res.data.otp);

      alert("OTP Resent Successfully");

      setTimer(60);
      setCanResend(false);

    } catch (error) {

      alert("Failed to resend OTP");

    }

  };

  /* ==============================
     VERIFY OTP
  ============================== */
  const verifyOtp = () => {

    if (enteredOtp.trim() === otp.toString().trim()) {

      alert("Email verified successfully");

      navigate("/reset-password", { state: { email } });

    } else {

      alert("Invalid OTP");

    }

  };

  return (

    <div
      className="d-flex justify-content-center align-items-center"
      style={{ marginTop: "6%" }}
    >

      <div className="card shadow p-4" style={{ width: "500px" }}>

        <form onSubmit={handleSubmit}>

          <div className="row mb-4 text-center">

            <div className="col-12">

              <img
                src={logo}
                alt="logo"
                height="100"
                width="100"
                className="mb-3 rounded-circle"
              />

              <h1
                style={{
                  fontWeight: 700,
                  fontFamily: "Times New Roman, Times, serif",
                }}
              >
                Forgot Password
              </h1>

              <p>Enter your registered email to reset your password</p>

            </div>

          </div>

          {errorMessage && (
            <div className="alert alert-danger">
              {errorMessage}
            </div>
          )}

          {message && (
            <div className="alert alert-success">
              {message}
            </div>
          )}

          {/* EMAIL */}
          <div className="form-group mb-3">

            <input
              type="email"
              className="form-control"
              placeholder="Enter Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >

            {loading ? "Processing..." : "Send Verification Code"}

          </button>

          <div className="text-center mt-3">

            <a href="/login" style={{ color: "blue" }}>
              Back to Login
            </a>

          </div>

        </form>

      </div>

      {/* OTP POPUP */}

      {showOtpPopup && (

        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >

          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "10px",
              width: "350px",
              textAlign: "center"
            }}
          >

            <h4>Email Verification</h4>

            <input
              type="text"
              placeholder="Enter OTP"
              className="form-control mt-3"
              value={enteredOtp}
              onChange={(e) => setEnteredOtp(e.target.value)}
            />

            <button
              className="btn btn-success w-100 mt-3"
              onClick={verifyOtp}
            >
              Verify OTP
            </button>

            <p style={{marginTop:"10px"}}>
              Time Remaining: {timer}s
            </p>

            {canResend && (
              <button
                className="btn btn-warning w-100 mt-2"
                onClick={resendOtp}
              >
                Resend OTP
              </button>
            )}

          </div>

        </div>

      )}

    </div>

  );
}

export default ForgotPassword;