import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api"; // ✅ USE API INSTANCE
import "../../css/CompanyHeader.css";

function CompanyHeader() {
  const [company, setCompany] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  /* ===============================
     LOAD COMPANY FROM SESSION
  =============================== */
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const session = JSON.parse(sessionStorage.getItem("userSession"));
        if (!session) return;

        // ✅ Correct API call
        const res = await API.get(`/companies?email=${session.email}`);
        setCompany(res.data);

      } catch (err) {
        console.error("Error loading company:", err);
      }
    };

    fetchCompany();
  }, []);

  /* ===============================
     SHIFT CONTENT WHEN SIDEBAR OPENS
  =============================== */
  useEffect(() => {
    const content = document.querySelector(".content");
    if (content) {
      content.style.marginLeft = sidebarOpen ? "260px" : "0px";
      content.style.transition = "margin-left 0.3s ease";
    }
  }, [sidebarOpen]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    sessionStorage.removeItem("userSession");
    setSidebarOpen(false);
    setCompany(null);
    navigate("/home", { replace: true });
    setTimeout(() => window.location.reload(), 300);
  };

  /* ===============================
     IMAGE HELPER
  =============================== */
  const getImagePath = (logoPath) => {
    if (!logoPath) return "/images/default_user.png";
    return `https://internspark-backend.onrender.com/${logoPath}`;
  };

  if (!company) {
    return (
      <div style={{ marginTop: "100px", textAlign: "center" }}>
        <h4>Loading company details...</h4>
      </div>
    );
  }

  return (
    <>
      {/* HEADER */}
      <div className={`n1 container-fluid ${sidebarOpen ? "shifted" : ""}`}>
        <div className="row align-items-center justify-content-between">
          <div className="col-3">
            <img src="/images/web_logo.png" alt="Logo" className="main-logo" />
          </div>

          <div className="col-7 text-center">
            <ul className="horizontal-menu">
              <li><Link to="/HomePage">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/feedback">Feedback</Link></li>
            </ul>
          </div>

          <div className="col-2 text-end">
            <img
              src={getImagePath(company.c_logo)}
              alt={company.c_name}
              className="round-btn"
              onClick={toggleSidebar}
            />
          </div>
        </div>
      </div>

      {/* SIDEBAR */}
      <div id="company_sidebar" className={sidebarOpen ? "open" : ""}>
        <h2>{company.c_name}</h2>

        <div className="company_img mb-4">
          <img
            src={getImagePath(company.c_logo)}
            alt={company.c_name}
            id="simg"
          />
        </div>

        <div className="menu">
          <Link to="/companydashboard" className="menu-link">
            📊 Dashboard
          </Link>

          <Link to="/companyprofile" className="menu-link">
            👤 Profile
          </Link>

          <Link to="/companyinternship" className="menu-link">
            💼 Internship
          </Link>

          <Link to="/companyapplications" className="menu-link">
            🎓 Students
          </Link>

          <button onClick={handleLogout} className="menu-link">
            🚪 Logout
          </button>
        </div>
      </div>
    </>
  );
}

export default CompanyHeader;