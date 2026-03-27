import 'bootstrap/dist/css/bootstrap.min.css';
import '../index.css';
import { useEffect, useState } from "react";    
import API from "../api";
import "../css/header.css";
import Cookies from "js-cookie"; 
import { useNavigate } from 'react-router-dom';

function Internship() {
  const [internships, setInternships] = useState([]);
  const navigate = useNavigate();

  // Load Data
  const loadData = async (auth) => {
    try {
      const res = await API.get("/admin/internships", {
        headers: {
          userType: auth.userType
        }
      });

      setInternships(res.data);

    } catch (err) {
      console.error("Error fetching internships:", err);
    }
  };

  // Delete Internship
  const deleteInternship = async (id) => {
    const auth = JSON.parse(Cookies.get("auth"));

    if (!window.confirm("Are you sure you want to delete this internship?")) {
      return;
    }

    try {
      await API.delete(`/admin/internships/${id}`, {
        headers: {
          userType: auth.userType
        }
      });

      loadData(auth);

    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  useEffect(() => {
    const auth = Cookies.get("auth");

    if (!auth) {
      navigate("/");
      return;
    }

    try {
      const parsedAuth = JSON.parse(auth);

      // ❌ Not logged in
      if (!parsedAuth.isLoggedIn) {
        navigate("/");
        return;
      }

      // ❌ Not Admin
      if (parsedAuth.userType !== "Admin") {
        navigate("/");
        return;
      }

      // ✅ Load data
      loadData(parsedAuth);

    } catch (error) {
      navigate("/");
    }

  }, [navigate]);

  return (
    <div
      className="py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #eef2ff, #f8f9ff)",
        marginLeft: "180px",
        marginTop: "-30px"
      }}
    >
      <h1
        className="mb-4 text-center fw-bold"
        style={{
          fontFamily: "Poppins",
          color: "#1e293b",
          letterSpacing: "1px"
        }}
      >
        📋 Manage Internship
      </h1>

      {/* CARD */}
      <div
        style={{
          marginLeft: "170px",
          marginRight: "30px",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          background: "#ffffff"
        }}
      >
        <div className="table-responsive">
          <table className="table mb-0 text-center align-middle">

            {/* HEADER */}
            <thead
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff",
                fontSize: "14px",
                textTransform: "uppercase"
              }}
            >
              <tr>
                <th className="py-3">#</th>
                <th>Company</th>
                <th>Title</th>
                <th>Description</th>
                <th>Stipend</th>
                <th>Duration</th>
                <th>Eligibility</th>
                <th>Action</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {internships.length > 0 ? (
                internships.map((i, index) => (
                  <tr
                    key={i._id}
                    style={{
                      background: index % 2 === 0 ? "#f8faff" : "#ffffff",
                      transition: "all 0.25s ease"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#eef2ff";
                      e.currentTarget.style.transform = "scale(1.01)";
                      e.currentTarget.style.boxShadow =
                        "0 5px 15px rgba(99,102,241,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        index % 2 === 0 ? "#f8faff" : "#ffffff";
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <td className="fw-bold text-primary">{index + 1}</td>

                    <td className="fw-semibold">
                      {i.company?.c_name || "N/A"}
                    </td>

                    <td>{i.title}</td>

                    <td
                      style={{
                        maxWidth: "200px",
                        fontSize: "13px",
                        color: "#475569"
                      }}
                    >
                      {i.description}
                    </td>

                    <td>
                      <span
                        style={{
                          background: "#dcfce7",
                          color: "#166534",
                          padding: "4px 10px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "500"
                        }}
                      >
                        ₹ {i.stipend}
                      </span>
                    </td>

                    <td>{i.duration}</td>

                    <td
                      style={{
                        fontSize: "13px",
                        color: "#64748b"
                      }}
                    >
                      {i.elegibility}
                    </td>

                    <td>
                      <button
                        style={{
                          border: "none",
                          padding: "6px 14px",
                          borderRadius: "8px",
                          background:
                            "linear-gradient(135deg, #ff4d4f, #ff7875)",
                          color: "#fff",
                          fontSize: "13px",
                          fontWeight: "500",
                          transition: "0.2s",
                          boxShadow:
                            "0 3px 8px rgba(255,77,79,0.3)"
                        }}
                        onMouseEnter={(e) =>
                          (e.target.style.transform = "scale(1.08)")
                        }
                        onMouseLeave={(e) =>
                          (e.target.style.transform = "scale(1)")
                        }
                        onClick={() => deleteInternship(i._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="py-4 text-muted">
                    No internships available.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default Internship;