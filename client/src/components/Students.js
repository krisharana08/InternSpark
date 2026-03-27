import 'bootstrap/dist/css/bootstrap.min.css';
import '../index.css';
import { useEffect, useState } from "react";
import API from "../api";
import "../css/header.css";
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

function Students() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  // Load data
  const loadData = async () => {
    try {
      const res = await API.get("/admin/students");
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Delete student
  const deleteStud = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await API.delete(`/admin/students/${id}`);
      loadData();
    } catch (err) {
      console.error("Error deleting student:", err);
    }
  };

  // Auth check
  useEffect(() => {
    const auth = Cookies.get("auth");
    if (!auth) {
      navigate("/");
    }
  }, [navigate]);

return (
  <div
    className="py-5"
    style={{
      minHeight: "100vh",
      background: "linear-gradient(120deg, #eef2ff, #f8f9ff)",
      marginLeft: "175px",
      marginTop: "-40px"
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
      👨‍🎓 Manage Students
    </h1>

    {/* CARD */}
    <div
      style={{
        marginLeft: "180px",
        marginRight: "20px",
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
              fontSize: "15px",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}
          >
            <tr>
              <th className="py-3">#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {students.length > 0 ? (
              students.map((s, index) => (
                <tr
                  key={s._id}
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

                  <td className="fw-semibold text-dark">
                    {s.s_fullname}
                  </td>

                  <td style={{ color: "#475569" }}>{s.s_email}</td>
                  <td>{s.s_phone}</td>
                  <td>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "20px",
                        background:
                          s.s_gender === "Male"
                            ? "#dbeafe"
                            : "#fce7f3",
                        color:
                          s.s_gender === "Male"
                            ? "#1d4ed8"
                            : "#be185d",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}
                    >
                      {s.s_gender}
                    </span>
                  </td>

                  <td style={{ fontSize: "13px" }}>
                    {new Date(s.s_dob).toLocaleDateString()}
                  </td>

                  <td style={{ fontSize: "13px", color: "#64748b" }}>
                    {s.s_address}
                  </td>

                  <td>
                    <button
                      style={{
                        border: "none",
                        padding: "6px 14px",
                        borderRadius: "8px",
                        background: "linear-gradient(135deg, #ff4d4f, #ff7875)",
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: "500",
                        transition: "0.2s",
                        boxShadow: "0 3px 8px rgba(255,77,79,0.3)"
                      }}
                      onMouseEnter={(e) =>
                        (e.target.style.transform = "scale(1.08)")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.transform = "scale(1)")
                      }
                      onClick={() => deleteStud(s._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="py-4 text-muted">
                  No students available.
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

export default Students;