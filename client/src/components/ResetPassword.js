import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../images/simg.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import API from "../api";

function ResetPassword() {

  const location = useLocation();
  const email = location.state?.email;

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    setErrorMessage("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    try {

      setLoading(true);

      const res = await API.post("/auth/reset-password", {
        email,
        newPassword
      });

      setMessage(res.data.message || "Password updated successfully");

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {

      if (err.response) {
        setErrorMessage(err.response.data.message || "Error occurred");
      } else {
        setErrorMessage("Server not responding");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ marginTop: "6%" }}>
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

              <h1 style={{ fontWeight: 700, fontFamily: "Times New Roman, Times, serif" }}>
                Reset Password
              </h1>

              <p>{email}</p>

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

          <div className="form-group mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>

          <div className="text-center mt-3">
            <a href="/login">Back to Login</a>
          </div>

        </form>
      </div>
    </div>
  );
}

export default ResetPassword;