import React, { useEffect, useState } from "react";
import API from "../../api";   // ✅ USE YOUR API FILE
import "../../css/CompanyList.css";
import { useNavigate } from "react-router-dom";

function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const [industry, setIndustry] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const res = await API.get("/companies");   // ✅ NO FULL URL HERE
      setCompanies(res.data);
    } catch (err) {
      console.error("Error fetching companies:", err);
    }
  };

  const handleIndustryChange = (e) => setIndustry(e.target.value);

  const filteredCompanies = companies.filter((c) => {
    if (industry === "" || industry === "Show All") return true;
    return c.c_type === industry;
  });

  return (
    <div className="company-list-container mt-4" style={{marginRight:"7%",marginLeft:"7%"}}>
      <div className="row justify-content-center">
        <div className="form-group col-md-6 mb-4">
          <label htmlFor="industryType" className="font-weight-bold">
            <h3 style={{ marginLeft: "16%" }}>Industry Type:</h3>
          </label>
          <br />
          <select
            id="industryType"
            className="form-control"
            value={industry}
            onChange={handleIndustryChange}
            style={{ width: "60%", marginLeft: "16%" }}
          >
            <option value="">Show All</option>
            <option value="IT Services">IT Services</option>
            <option value="Finance">Banking, Finance & Insurance</option>
            <option value="Education">Education & Training</option>
            <option value="Healthcare">Healthcare & Pharmaceuticals</option>
            <option value="Manufacturing">Manufacturing & Production</option>
            <option value="Marketing">Marketing & Advertising</option>
            <option value="Telecommunication">Telecommunication</option>
            <option value="Hospitality">Hospitality & Tourism</option>
            <option value="Retail">Retail & E-commerce</option>
            <option value="Construction">Construction & Real Estate</option>
            <option value="Government">Government & Public Sector</option>
            <option value="Agriculture">Agriculture & Food Industry</option>
            <option value="Energy">Energy & Power</option>
            <option value="Software">Software</option>
          </select>
        </div>
      </div>

      <div
        className="row mt-4 justify-content-start"
        style={{ marginLeft: "15%" }}
      >
        {filteredCompanies.length > 0 ? (
          filteredCompanies.map((company) => (
            <div className="col-md-4 mb-4" key={company._id}>
              <div className="card p-4 h-100 company-card">
                <div className="d-flex align-items-center">
                  <div className="logo">
                    <img
                      src={`https://internspark-backend.onrender.com/${company.c_logo}`}
                      alt={company.c_name}
                      className="slogo"
                    />
                  </div>

                  <div className="data ml-5" style={{ marginLeft: "20%",marginTop:"5%" }}>
                    <p className="name" style={{ fontSize: "18px" }}>
                      {company.c_name}
                    </p>

                    <p className="website">
                      <a
                        href={company.c_website}
                        style={{ color: "blue", fontSize: "14px" }}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {company.c_website}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <p className="email">📧 {company.c_email}</p>
                  <p className="address">📍 {company.c_address}</p>
                  <p className="des">{company.c_description}</p>
                </div>

                <div className="mt-3">
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      navigate(`/internships/${company._id}`)
                    }
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-danger">No companies found.</p>
        )}
      </div>
    </div>
  );
}

export default CompanyList;