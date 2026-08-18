import React, { useEffect, useState } from "react";
import API from "../../api"; // ✅ USE YOUR api.js
import "../../css/CompanyDash.css";

function CompanyDashboard() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getLogo = (logoPath) => {
    if (!logoPath) return "/images/default_user.png";
    return `https://internspark-backend.onrender.com/${logoPath}`;
  };

  const fetchCompanyData = async () => {
    try {
      setLoading(true);
      setError("");

      const session = JSON.parse(sessionStorage.getItem("userSession"));

      if (!session || session.userType !== "Company") {
        setError("Unauthorized access");
        setLoading(false);
        return;
      }

      // Get company by email
      const companyRes = await API.get(`/companies?email=${session.email}`);
      const companyData = companyRes.data;

      if (!companyData) {
        setError("Company not found");
        setLoading(false);
        return;
      }

      // Get internships
      const internshipsRes = await API.get(
        `/internships/company/${companyData._id}`
      );

      const internships = internshipsRes.data;

      // Get applications
      const applicationsRes = await API.get(`/applications`);

      const allApplications = applicationsRes.data;

      // FIXED FILTER
      const companyApplications = allApplications.filter(
        (app) =>
          app.internship &&
          internships.some(
            (i) => i._id === app.internship._id
          )
      );

      setCompany({
        ...companyData,

        totalInternships: internships.length,

        totalApplications: companyApplications.length,

        acceptedApplications: companyApplications.filter(
          (a) => a.status === "Accepted"
        ).length,

        rejectedApplications: companyApplications.filter(
          (a) => a.status === "Rejected"
        ).length,
      });

    } catch (err) {
      console.error(err);
      setError("Failed to fetch company data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="loading" style={{ color: "red" }}>{error}</div>;
  if (!company) return null;

  return (
    <div className="dashboard-container">
      <div className="company-hero">
        <img
          src={getLogo(company.c_logo)}
          alt={company.c_name}
          className="company-img"
        />
        <h1>{company.c_name}</h1>
        <p>{company.c_email}</p>
      </div>

      <div className="stats-row">
        <div className="stats-card internships">
          <h3>{company.totalInternships || 0}</h3>
          <p>Total Internships</p>
        </div>

        <div className="stats-card applications">
          <h3>{company.totalApplications || 0}</h3>
          <p>Total Applications</p>
        </div>

        <div className="stats-card accepted">
          <h3>{company.acceptedApplications || 0}</h3>
          <p>Accepted</p>
        </div>

        <div className="stats-card rejected">
          <h3>{company.rejectedApplications || 0}</h3>
          <p>Rejected</p>
        </div>
      </div>
    </div>
  );
}

export default CompanyDashboard;