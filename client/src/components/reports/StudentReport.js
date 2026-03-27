import React, { useEffect, useState } from "react";
import API from "../../api";

function StudentReport() {

  const [students, setStudents] = useState([]);

  const [filters, setFilters] = useState({
    gender: "",
    fromDate: "",
    toDate: ""
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  // Fetch Students
  const fetchStudents = async (customFilters = filters) => {

    try {

      const res = await API.get("/student-report", {
        params: customFilters
      });

      setStudents(res.data);

    } catch (error) {
      console.error("Error fetching students:", error);
    }

  };

  // Handle input change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFilters({
      ...filters,
      [name]: value
    });

  };

  // Apply Filters
  const handleFilter = () => {
    fetchStudents();
  };

  // Remove Filters
  const handleResetFilters = () => {

    const resetFilters = {
      gender: "",
      fromDate: "",
      toDate: ""
    };

    setFilters(resetFilters);

    fetchStudents(resetFilters);

  };

  return (

    <div className="mt-4" style={{ marginLeft: "22%", marginRight: "7%" }}>

      <h2 className="mb-3">Student Report</h2>

      <h5 className="mb-4">Total Students: {students.length}</h5>

      {/* FILTER CARD */}

      <div className="card p-3 mb-4 shadow-sm">

        <div className="row">

          {/* Gender Filter */}
          <div className="col-md-3">
            <label className="form-label">Gender</label>
            <select
              name="gender"
              className="form-control"
              value={filters.gender}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Profile Created From */}
          <div className="col-md-3">
            <label className="form-label">Profile Created From</label>
            <input
              type="date"
              name="fromDate"
              className="form-control"
              value={filters.fromDate}
              onChange={handleChange}
            />
          </div>

          {/* Profile Created To */}
          <div className="col-md-3">
            <label className="form-label">Profile Created To</label>
            <input
              type="date"
              name="toDate"
              className="form-control"
              value={filters.toDate}
              onChange={handleChange}
            />
          </div>

        </div>

        {/* Buttons */}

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

      {/* STUDENT TABLE */}

      <table className="table table-bordered table-hover shadow-sm">

        <thead className="table-dark">

          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Profile Created Date</th>
          </tr>

        </thead>

        <tbody>

          {students.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                No students found
              </td>
            </tr>
          ) : (
            students.map((s) => (

              <tr key={s._id}>

                <td>{s.s_fullname}</td>

                <td>{s.s_email}</td>

                <td>{s.s_gender}</td>

                <td>{s.s_phone}</td>

                <td>{s.s_address}</td>

                <td>
                  {new Date(s.created_date).toLocaleDateString("en-GB")}
                </td>

              </tr>

            ))
          )}

        </tbody>

      </table>

    </div>

  );

}

export default StudentReport;