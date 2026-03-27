import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import "../../css/InternshipPage.css";

function InternshipPage() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [internships, setInternships] = useState([]);
  const [filterRange, setFilterRange] = useState("Show All");

  // store applied internship ids
  const [appliedInternships, setAppliedInternships] = useState([]);

  const session = JSON.parse(sessionStorage.getItem("userSession"));
  const studentId = session?._id;


  useEffect(() => {

    fetchInternships();

    if (studentId) {
      fetchAppliedInternships();
    }

  }, [id]);


  // ✅ Fetch internships
  const fetchInternships = async () => {

    try {

      const res = await API.get(`/internships/company/${id}`);

      setInternships(res.data);

    } catch (err) {

      console.error(err);

    }

  };


  // ✅ Fetch applications of student
  const fetchAppliedInternships = async () => {

    try {

      const res = await API.get(`/applications/student/${studentId}`);

      const appliedIds = res.data.map(
        app => app.internship?._id
      );

      setAppliedInternships(appliedIds);

    } catch (error) {

      console.error(error);

    }

  };


  const isInRange = (stipend, range) => {

    stipend = Number(stipend);

    switch (range) {

      case "0-10000":
        return stipend >= 0 && stipend <= 10000;

      case "11000-20000":
        return stipend >= 11000 && stipend <= 20000;

      case "21000-30000":
        return stipend >= 21000 && stipend <= 30000;

      case "31000-40000":
        return stipend >= 31000 && stipend <= 40000;

      case "40000+":
        return stipend > 40000;

      default:
        return true;

    }

  };


  const filteredInternships =
    filterRange === "Show All"
      ? internships
      : internships.filter(i =>
          isInRange(i.stipend, filterRange)
        );


  const handleApplyClick = (internshipId) => {

    if (!session || session.userType !== "Student") {

      alert("Please login as student first!");

      navigate("/login");

      return;

    }

    // ✅ check already applied
    if (appliedInternships.includes(internshipId)) {

      alert("You already applied for this internship");

      return;

    }

    navigate(`/apply/${internshipId}`);

  };


  return (

    <div className="internship-container mt-4">

      <h2 className="text-center mb-4 fw-bold">
        All Internships
      </h2>


      {/* FILTER */}
      <div className="filter-section mb-3 text-center">

        <label className="me-2 fw-semibold">
          Stipend Range:
        </label>

        <select
          className="form-select d-inline-block mb-4"
          value={filterRange}
          onChange={(e) =>
            setFilterRange(e.target.value)
          }
          style={{ width: "200px" }}
        >

          <option value="Show All">Show All</option>
          <option value="0-10000">₹0 - ₹10,000</option>
          <option value="11000-20000">₹11,000 - ₹20,000</option>
          <option value="21000-30000">₹21,000 - ₹30,000</option>
          <option value="31000-40000">₹31,000 - ₹40,000</option>
          <option value="40000+">Above ₹40,000</option>

        </select>

      </div>


      {/* TABLE */}
      <div className="table-responsive">

        <table className="table table-bordered text-center">

          <thead className="table-dark">

            <tr>

              <th>Title</th>
              <th>Description</th>
              <th>Stipend</th>
              <th>Duration</th>
              <th>Eligibility</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredInternships.length > 0 ? (

              filteredInternships.map(intern => {

                const alreadyApplied =
                  appliedInternships.includes(intern._id);

                return (

                  <tr key={intern._id}>

                    <td>{intern.title}</td>
                    <td>{intern.description}</td>
                    <td>₹{intern.stipend}</td>
                    <td>{intern.duration}</td>
                    <td>{intern.elegibility}</td>

                    <td>

                      <button
                        className={
                          alreadyApplied
                            ? "btn btn-secondary btn-sm"
                            : "btn btn-success btn-sm"
                        }
                        disabled={alreadyApplied}
                        onClick={() =>
                          handleApplyClick(intern._id)
                        }
                      >

                        {alreadyApplied
                          ? "Already Applied"
                          : "Apply"}

                      </button>

                    </td>

                  </tr>

                );

              })

            ) : (

              <tr>

                <td colSpan={6}>
                  No internships found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default InternshipPage;