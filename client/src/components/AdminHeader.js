import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from "react-router-dom";
import "../css/AdminHeader.css";
import adminPfp from "../images/admin_pfp.jpg";
import Cookies from "js-cookie";
import { useState, useEffect } from "react";

function AdminHeader() {

  const navigate = useNavigate();
  const [showReports, setShowReports] = useState(false);

  // ✅ Protect Admin Access
  useEffect(() => {
    const auth = Cookies.get("auth");

    if (!auth) {
      navigate("/");
      return;
    }

    try {
      const parsedAuth = JSON.parse(auth);

      if (!parsedAuth.isLoggedIn || parsedAuth.userType !== "Admin") {
        navigate("/");
      }

    } catch (error) {
      navigate("/");
    }

  }, [navigate]);

  // ✅ Logout
  const handleLogout = () => {
    Cookies.remove("auth", { path: "/" });
    sessionStorage.removeItem("userSession"); // ✅ extra safety
    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">ADMIN PANEL</h2>

      <div id="admin_img">
        <img src={adminPfp} id="aimg" alt="Admin Profile" />
      </div>

      <div className="menu">

        <Link to="/dashboard" className="menu-link">📊 Dashboard</Link>

        <Link to="/internship" className="menu-link">📋 Manage Internship</Link>

        <Link to="/student" className="menu-link">👨‍🎓 Manage Students</Link>

        <Link to="/company" className="menu-link">🏢 Manage Company</Link>

        {/* Reports */}
        <div
          className="menu-link reports-link"
          onClick={() => setShowReports(!showReports)}
        >
          📑 Reports
        </div>

        {showReports && (
          <div className="reports-submenu">
            <Link to="/application-report" className="submenu-link">
              Application Report
            </Link>

            <Link to="/company-report" className="submenu-link">
              Company Report
            </Link>

            <Link to="/student-report" className="submenu-link">
              Student Report
            </Link>

            <Link to="/feedback-report" className="submenu-link">
              Feedback Report
            </Link>
            <Link to="/contactus-report" className="submenu-link">
              Contact Us Report
            </Link>
          </div>
        )}

        <button onClick={handleLogout} className="menu-link logout-btn">
          🚪 Logout
        </button>

      </div>
    </div>
  );
}

export default AdminHeader;