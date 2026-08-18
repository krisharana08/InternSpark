import React, { useEffect, useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";

function CompanyReport() {

  const [companies, setCompanies] = useState([]);
  const [allCompanies, setAllCompanies] = useState([]);
  const [selectedType, setSelectedType] = useState("");
const [types, setTypes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
  try {

    const res = await API.get("/company-report");

    setCompanies(res.data);
    setAllCompanies(res.data);

    // get unique company types
    const uniqueTypes = [
      ...new Set(res.data.map((c) => c.c_type))
    ];

    setTypes(uniqueTypes);

  } catch (error) {
    console.error(error);
  }
};

  // FILTER BY TYPE
  const handleTypeFilter = (e) => {

  const type = e.target.value;

  setSelectedType(type);

  if (type === "") {
    setCompanies(allCompanies);
  } else {

    const filtered = allCompanies.filter(
      c => c.c_type === type
    );

    setCompanies(filtered);

  }

};

  // NAVIGATE TO INTERNSHIP PAGE
  const viewInternships = (companyId) => {

    navigate(`/company-internships/${companyId}`);

  };

  return (

    <div className=" mt-4" style={{ marginLeft: "22%", marginRight:'7%' }}>

      <h2 className="mb-4">Company List Report</h2>

      {/* FILTER */}

      <div className="card p-3 mb-3">

        <label className="mb-2">Filter by Company Type</label>

        <select
  className="form-control"
  value={selectedType}
  onChange={handleTypeFilter}
>
  <option value="">All Types</option>

  {types.map((type, index) => (
    <option key={index} value={type}>
      {type}
    </option>
  ))}

</select>

      </div>

      {/* TABLE */}

      <table className="table table-bordered table-hover" >

        <thead className="table-dark">

          <tr>

            <th>Logo</th>
            <th>Company</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Type</th>
            <th>Total Internships</th>
            <th>Website</th>
            <th>Internships</th>

          </tr>

        </thead>

        <tbody>

          {companies.map((company) => (

            <tr key={company._id}>

              <td>

                <img
                  src={`https://internspark-backend.onrender.com/${company.c_logo}`}
                  width="70"
                  alt="logo"
                />

              </td>

              <td>{company.c_name}</td>

              <td>{company.c_email}</td>

              <td>{company.c_phone}</td>

              <td>{company.c_type}</td>
               <td>
    <span className="badge bg-success">
      {company.internshipCount}
    </span>
  </td>


              <td>

                <a
                  href={company.c_website}
                  target="_blank"
                  rel="noreferrer"
                  className="link-primary"
                >
                  Visit
                </a>

              </td>

              <td>

                <button
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    viewInternships(company._id)
                  }
                >

                  View Internships

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default CompanyReport;