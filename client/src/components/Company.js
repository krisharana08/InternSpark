import { useEffect, useState } from "react";
import API from "../api"
import "../css/CompanyCards.css"; // new CSS file
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

function Company() {
  const [company, setCompany] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const res = await API.get("/admin/companies");
      setCompany(res.data);
    } catch (err) {
      console.error("Error fetching company data:", err);
    }
  };

  const deleteCompany = async (id) => {
    if (!window.confirm("Are you sure you want to delete this company?")) {
      return;
    }

    try {
      await API.delete(`/admin/companies/${id}`);
      loadData();
    } catch (err) {
      console.error("Error deleting company:", err);
    }
  };

  useEffect(() => {
    const auth = Cookies.get("auth");
    if (!auth) {
      navigate("/");
    } else {
      loadData();
    }
  }, [navigate]);

  return (
    <div className="company-container">
      <h1 className="page-title" style={{marginLeft:"12%",marginBottom:"3%"}}>🏢 Manage Companies</h1>

      <div className="company-grid" style={{marginLeft:"20%"}}>
        {company.length > 0 ? (
          company.map((c) => (
            <div key={c._id} className="company-card">

              {/* Logo */}
              <div className="company-logo">
                <img
                  src={`https://internspark-backend.onrender.com/${c.c_logo}`}
                  alt={c.c_name}
                  onError={(e) => (e.target.src = "/fallback-logo.png")}
                />
              </div>

              {/* Info */}
              <div className="company-info">
                <h2>{c.c_name}</h2>

                <div className="info-row">
                  <span>📞 {c.c_phone}</span>
                  <span>📧 {c.c_email}</span>
                </div>

                <div className="info-row">
                  <a href={c.c_website} target="_blank" rel="noreferrer" style={{color:"blue",fontSize:"15px"}}>
                    🌐 {c.c_website}
                  </a>
                </div>

                <p className="address">📍 {c.c_address}</p>

                <div className="tags">
                  <span>{c.c_type}</span>
                  <span>Since {new Date(c.c_date).getFullYear()}</span>
                </div>

                <p className="description">{c.c_description}</p>
              </div>

              {/* Actions */}
              <div className="card-actions">
                <button className="delete-btn" onClick={() => deleteCompany(c._id)}>
                  🗑 Delete
                </button>
              </div>

            </div>
          ))
        ) : (
          <p className="no-data">No companies available.</p>
        )}
      </div>
    </div>
  );
}

export default Company;
