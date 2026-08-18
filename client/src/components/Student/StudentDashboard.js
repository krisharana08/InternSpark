import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import "../../css/StudentDashboard.css";

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [internships, setInternships] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [appliedInternships, setAppliedInternships] = useState([]);
  const navigate = useNavigate();

  const session = JSON.parse(sessionStorage.getItem("userSession"));
  const studentId = session?._id;

  useEffect(() => {
    if (!session || session.userType !== "Student") {
      navigate("/login");
      return;
    }

    API.get(`/student/${studentId}`).then(res => setStudent(res.data));
    API.get("/internships").then(res => setInternships(res.data));
    API.get("/companies").then(res => setCompanies(res.data));

    API.get(`/applications/student/${studentId}`)
      .then(res => {
        const ids = res.data.map(app => app.internship?._id);
        setAppliedInternships(ids);
      })
      .catch(err => console.error(err));

  }, [studentId, navigate]);

  const handleApplyClick = (id) => {
    if (appliedInternships.includes(id)) return;
    navigate(`/apply/${id}`);
  };

  if (!student) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard-container" style={{marginTop:"10px"}}>

      {/* WELCOME */}
        <div className="dashboard-header mb-4">
        <div>
          <h2>Welcome back, {student.s_fullname} 👋</h2>
          <p>Here’s what’s happening with your account today.</p>
        </div>
        </div>

        {/* STATS */}
        <div className="row mb-4">

        <div className="col-md-4">
          <div className="stat-card blue">
            <h6>Total Internships</h6>
            <h2>{internships.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card purple">
            <h6>Companies</h6>
            <h2>{companies.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card green">
            <h6>Profile Status</h6>
            <h2>Active</h2>
          </div>
        </div>

        </div>

         {/* PROFILE */}
      <div className="profile-item">
        <span>Name :</span>
        <p>{student.s_fullname}</p>
      </div>

      <div className="profile-item">
        <span>Email :</span>
        <p>{student.s_email}</p>
      </div>

      <div className="profile-item">
        <span>Phone :</span>
        <p>{student.s_phone}</p>
      </div>

      <div className="profile-item">
        <span>Address :</span>
        <p>{student.s_address}</p>
      </div>

      <div className="profile-item">
        <span>Gender :</span>
        <p>{student.s_gender}</p>
      </div>

      <div className="profile-item">
        <span>DOB :</span>
        <p>{new Date(student.s_dob).toLocaleDateString()}</p>
      </div>

      {/* INTERNSHIPS */}
      <div className="section">
        <h4>Latest Internships</h4>

        <div className="card-grid">
          {internships.slice(0, 6).map(item => {
            const company = companies.find(c => c._id === item.company);
            const applied = appliedInternships.includes(item._id);

            return (
              <div className="internship-card" key={item._id}>

                {company && (
                  <img
                    src={`https://internspark-backend.onrender.com/${company.c_logo}`}
                    alt=""
                    className="logo"
                  />
                )}

                <h5>{item.title}</h5>
                <p className="company-name">
                  {company?.c_name || "Company"}
                </p>

                <p>💰 ₹{item.stipend}</p>
                <p>⏳ {item.duration}</p>

                <button
                  className={applied ? "btn disabled" : "btn primary"}
                  disabled={applied}
                  onClick={() => handleApplyClick(item._id)}
                >
                  {applied ? "Applied" : "Apply Now"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

     

    </div>
  );
}

export default StudentDashboard;