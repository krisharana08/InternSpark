import React, { useEffect, useState } from "react";
import API from "../../api";

function ApplicationReport() {

  const [applications, setApplications] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [internships, setInternships] = useState([]);

  const [filters, setFilters] = useState({
    company: "",
    internship: "",
    status: "",
    fromDate: "",
    toDate: ""
  });

  useEffect(() => {
    fetchCompanies();
    fetchApplications();
  }, []);

  const fetchCompanies = async () => {

    const res = await API.get("/companies");
    setCompanies(res.data);

  };

    const fetchInternships = async (companyId) => {
    const res = await API.get(`/internships/company/${companyId}`);
    setInternships(res.data);
    };

  const fetchApplications = async (customFilters = filters) => {

    const res = await API.get("/application-report", {
      params: customFilters
    });

    setApplications(res.data);

  };

  const handleChange = (e) => {

    const { name, value } = e.target;

    const newFilters = { ...filters, [name]: value };

    setFilters(newFilters);

    if (name === "company") {
      fetchInternships(value);
      newFilters.internship = "";
    }

  };

  const handleResetFilters = () => {

  const resetFilters = {
    company: "",
    internship: "",
    status: "",
    fromDate: "",
    toDate: ""
  };

  setFilters(resetFilters);
  setInternships([]); // clear internship dropdown

  fetchApplications(resetFilters); // reload all data

};

  const handleFilter = () => {
    fetchApplications();
  };

  return (

    <div className=" mt-4" style={{ marginLeft: "22%", marginRight:'7%' }}>

      <h2 className="mb-4">Application Report</h2>

      {/* FILTER CARD */}

      <div className="card p-3 mb-4 shadow-sm">

        <div className="row">

          <div className="col-md-3">
            <label>Company</label>
            <select
              name="company"
              className="form-control"
              value={filters.company}
              onChange={handleChange}
            >
              <option value="">All Companies</option>
              {companies.map(c => (
                <option key={c._id} value={c._id}>{c.c_name}</option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label>Internship</label>
            <select
              name="internship"
              className="form-control"
              value={filters.internship}
              onChange={handleChange}
            >
              <option value="">All Internships</option>
              {internships.map(i => (
                <option key={i._id} value={i._id}>{i.title}</option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <label>Status</label>
            <select
              name="status"
              className="form-control"
              value={filters.status}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="col-md-2">
            <label>From</label>
            <input
              type="date"
              name="fromDate"
              className="form-control"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-2">
            <label>To</label>
            <input
              type="date"
              name="toDate"
              className="form-control"
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="mt-3">

            <button
                className="btn btn-primary me-2"
                onClick={handleFilter}
            >
                Apply Filters
            </button>

            <button
                className="btn btn-secondary"
                onClick={handleResetFilters}
            >
                Remove Filters
            </button>

            </div>

      </div>

      {/* REPORT TABLE */}

      <table className="table table-bordered table-hover shadow-sm">

        <thead className="table-dark">

          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Company</th>
            <th>Internship</th>
            <th>Resume</th>
            <th>Status</th>
            <th>Date</th>
          </tr>

        </thead>

        <tbody>

          {applications.map(app => (

            <tr key={app._id}>

              <td>{app.student?.s_fullname}</td>

              <td>{app.student?.s_email}</td>

              <td>{app.internship?.company?.c_name}</td>

              <td>{app.internship?.title}</td>

              <td>
                <a
                  href={`https://internspark-backend.onrender.com/${app.resume_link}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary"
                >
                  View Resume
                </a>
              </td>

              <td>
                <span className={`badge 
                  ${app.status === "Accepted" ? "bg-success" :
                  app.status === "Rejected" ? "bg-danger" :
                  "bg-warning text-dark"}`}>
                  {app.status}
                </span>
              </td>

              <td>{new Date(app.applied_date).toLocaleDateString()}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default ApplicationReport;