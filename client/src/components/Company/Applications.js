import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import API from "../../api";

function Applications() {

  const [applications, setApplications] = useState([]);
  const [internships, setInternships] = useState([]);
  const [filterTitle, setFilterTitle] = useState("");
  const [companyId, setCompanyId] = useState(null);

  useEffect(() => {

    const fetchData = async () => {
      try {

        const session = JSON.parse(
          sessionStorage.getItem("userSession")
        );

        if (!session || !session._id) {
          console.error("Session missing");
          return;
        }

        const companyId = session._id;
        setCompanyId(companyId);

        // get internships
        const internshipRes =
          await API.get(`/internships/company/${companyId}`);

        setInternships(internshipRes.data || []);

        // get applications
        const appRes = await API.get("/applications");

        const companyApplications =
          (appRes.data || []).filter(app =>
            app.internship?.company === companyId
          );

        setApplications(companyApplications);

      } catch (error) {
        console.error("Error loading applications:", error);
      }
    };

    fetchData();

  }, []);

  /* ===============================
     ACCEPT / REJECT APPLICATION
  =============================== */
  const handleAction = async (appId, action) => {

    try {

      await API.put(`/applications/${appId}`, {
        status: action
      });

      setApplications(prev =>
        prev.map(app =>
          app._id === appId
            ? { ...app, status: action }
            : app
        )
      );

      alert(`Application ${action} successfully`);

    } catch (error) {

      console.error(error);
      alert("Failed to update application");

    }

  };

  /* ===============================
     FILTER APPLICATIONS BY TITLE
  =============================== */
  const filteredApps =
    filterTitle === ""
      ? applications
      : applications.filter(app =>
          app.internship?.title === filterTitle
        );

  return (

    <div
      className="my-5"
      style={{
        marginLeft: "20%",
        marginRight: "10%"
      }}
    >

      <section className="ms-5">

        <h1 className="mb-4 mt-4 fw-bold text-primary">
          Students Applied for Internships
        </h1>

        {/* FILTER */}
        <div className="card shadow mb-4 border-0">
          <div className="card-body">
            <div className="row align-items-center">
              <div className="col-3">
                <h5>Search From Title:</h5>
              </div>

              <div className="col-5">
                <select
                  className="form-control"
                  value={filterTitle}
                  onChange={(e) =>
                    setFilterTitle(e.target.value)
                  }
                >
                  <option value="">
                    All Internships
                  </option>

                  {internships.map(i => (
                    <option
                      key={i._id}
                      value={i.title}
                    >
                      {i.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="card shadow border-0">
          <div className="card-body">

            {filteredApps.length > 0 ? (

              <table className="table table-bordered table-hover align-middle">

                <thead className="table-dark">
                  <tr>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Internship</th>
                    <th>Resume</th>
                    <th>Projects</th> {/* 🆕 NEW COLUMN */}
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApps.map(app => (

                    <tr key={app._id}>

                      <td>{app.student?.s_fullname}</td>
                      <td>{app.student?.s_email}</td>
                      <td>{app.student?.s_phone}</td>
                      <td>{app.internship?.title}</td>

                      {/* Resume */}
                      <td>
                        <a
                          href={`https://internspark-backend.onrender.com/${app.resume_link}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: "blue" }}
                        >
                          View Resume
                        </a>
                      </td>

                      {/* 🆕 Projects */}
                      <td>
                        <span
                          style={{
                            color: "blue",
                            cursor: "pointer",
                            textDecoration: "underline"
                          }}
                          onClick={() =>
                            window.open(
                              `/company/student-projects/${app.student?._id}`,
                              "_blank"
                            )
                          }
                        >
                          View Projects
                        </span>
                      </td>

                      {/* Status */}
                      <td>
                        <span
                          className={`badge ${
                            app.status === "Accepted"
                              ? "bg-success"
                              : app.status === "Rejected"
                              ? "bg-danger"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td>
                        <div style={{ display: "flex", gap: "8px" }}>

                          <button
                            className="btn btn-success btn-sm"
                            disabled={app.status === "Accepted"}
                            onClick={() =>
                              handleAction(app._id, "Accepted")
                            }
                          >
                            Accept
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            disabled={app.status === "Rejected"}
                            onClick={() =>
                              handleAction(app._id, "Rejected")
                            }
                          >
                            Reject
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            ) : (

              <p className="text-muted">No applications found</p>

            )}

          </div>
        </div>

      </section>

    </div>
  );

}

export default Applications;