import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api";
import "../../css/StudentHeader.css";

function StudentHeader() {
  const [student, setStudent] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  /* ===============================
     LOAD STUDENT FROM SESSION
  =============================== */
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const session = JSON.parse(sessionStorage.getItem("userSession"));
        if (!session) return;

        const res = await API.get(`/student/${session._id}`);
        setStudent(res.data);

      } catch (error) {
        console.error("Error fetching student:", error);
      }
    };

    fetchStudent();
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
    setStudent(null);
    navigate("/home", { replace: true });
    setTimeout(() => window.location.reload(), 300);
  };

  /* ===============================
     IMAGE HELPER
  =============================== */
  const getProfileImage = () => {
    if (!student?.s_profileImage)
      return "/images/default_user.png";

    return `https://internspark-backend.onrender.com/${student.s_profileImage}`;
  };

  if (!student) {
    return (
      <div style={{ marginTop: "100px", textAlign: "center" }}>
        <h4>Loading student details...</h4>
      </div>
    );
  }

  return (
    <>
      {/* HEADER */}
      <div className={`n1 container-fluid ${sidebarOpen ? "shifted" : ""}`}>
        <div className="row align-items-center justify-content-between">

          {/* LOGO */}
          <div className="col-3">
            <img src="/images/web_logo.png" alt="Logo" className="main-logo" />
          </div>

          {/* MENU */}
          <div className="col-7 text-center">
            <ul className="horizontal-menu">
              <li><Link to="/HomePage">Home</Link></li>
              <li><Link to="/aboutus">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/feedback">Feedback</Link></li>
            </ul>
          </div>

          {/* PROFILE IMAGE */}
          <div className="col-2 text-end">
            <img
              src={getProfileImage()}
              alt={student.s_fullname}
              className="round-btn"
              onClick={toggleSidebar}
            />
          </div>

        </div>
      </div>

      {/* SIDEBAR */}
      <div id="student_sidebar" className={sidebarOpen ? "open" : ""}>
        <h2>{student.s_fullname}</h2>

        <div className="student_img mb-4 " style={{marginLeft:"25%"}}>
          <img
            src={getProfileImage()}
            alt={student.s_fullname}
            id="student_img"
          />
        </div>

        <div className="menu">
                  <Link to="/studentdashboard" className="menu-link">📊 Dashboard</Link>
                  <Link to="/manageStudentProfile" className="menu-link">👤 Profile</Link>
                  <Link to="/student/projects" className="menu-link">📁 My Projects</Link>
                  <Link to="/showcompany" className="menu-link">💼 Available Jobs</Link>
                  <Link to="/application" className="menu-link">📝 My Applications</Link>
                  

                  <button onClick={handleLogout} className="menu-link btn btn-link">
                    🚪 Logout
                  </button>
                </div>
      </div>
    </>
  );
}

export default StudentHeader;