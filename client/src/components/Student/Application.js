import React, { useEffect, useState } from "react";
import API from "../../api";
import "../../css/Application.css";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "status pending";
      case "accepted":
        return "status accepted";
      case "rejected":
        return "status rejected";
      default:
        return "status";
    }
  };

  useEffect(() => {
    const session = JSON.parse(sessionStorage.getItem("userSession"));

    if (!session || !session._id) {
      alert("Please login first");
      return;
    }

    fetchApplications(session._id);
  }, []);

  const fetchApplications = async (studentId) => {
    try {
      const res = await API.get(`/applications/student/${studentId}`);
      setApplications(res.data);
    } catch (err) {
      console.error("Fetch applications error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  if (applications.length === 0)
    return <h3 className="text-center mt-5">No applications found</h3>;

  return (
    <div
      className="application-container"
      style={{ marginLeft: "18%", marginRight: "5%" }}
    >
      <h2 className="application-title text-center">My Applications</h2>

      <table className="table modern-table text-center">
        <thead>
          <tr>
            <th>Internship</th>
            <th>Company</th>
            <th>Status</th>
            <th>Resume</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td className="title">
                {app.internship?.title || "N/A"}
              </td>

              <td className="company">
                {app.internship?.company?.c_name || "N/A"}
              </td>

              <td>
                <span className={getStatusClass(app.status)}>
                  {app.status}
                </span>
              </td>

              <td>
                <a
                  href={`https://internspark-backend.onrender.com/${app.resume_link}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{color:"blue"}}
                >
                  View Resume
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Applications;