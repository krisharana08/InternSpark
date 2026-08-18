import React, { useEffect, useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";
import "../../css/companyProfile.css";

function CompanyProfile() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  /* ===============================
     DELETE COMPANY
  =============================== */
  const deleteCompany = async (id) => {
    if (!window.confirm("Are you sure you want to delete your profile?")) return;

    try {
      await API.delete(`/companies/${id}`);
      sessionStorage.clear();
      navigate("/home");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Failed to delete profile");
    }
  };

  /* ===============================
     FETCH COMPANY FROM MONGODB
  =============================== */
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const session = JSON.parse(sessionStorage.getItem("userSession"));

        if (!session || session.userType !== "Company") {
          setError("No session found or unauthorized access.");
          setLoading(false);
          return;
        }

        const res = await API.get(`/companies?email=${session.email}`);
        setCompany(res.data);

      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch company data.");
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, []);

  const getLogoUrl = (path) => {
    if (!path) return "/images/default_user.png";
    return `https://internspark-backend.onrender.com/${path}`;
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error)
    return <div className="loading" style={{ color: "red" }}>{error}</div>;

  return (
    <section className="main-container">
      <div className="profile-card">

        <img src={getLogoUrl(company.c_logo)} alt="Company Logo" />
        <h3 className="mb-4">{company.c_name}</h3>

        <table>
          <tbody>
            <tr>
              <td><strong>Email:</strong></td>
              <td>{company.c_email}</td>
            </tr>
            <tr>
              <td><strong>Phone:</strong></td>
              <td>{company.c_phone}</td>
            </tr>
            <tr>
              <td><strong>Website:</strong></td>
              <td>
                <a
                  href={company.c_website}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "blue" }}
                >
                  {company.c_website}
                </a>
              </td>
            </tr>
            <tr>
              <td><strong>Address:</strong></td>
              <td>{company.c_address}</td>
            </tr>
            <tr>
              <td><strong>Type:</strong></td>
              <td>{company.c_type}</td>
            </tr>
            <tr>
              <td><strong>Established Date:</strong></td>
              <td>
                {company.c_date
                  ? new Date(company.c_date).toLocaleDateString("en-GB")
                  : ""}
              </td>
            </tr>
            <tr>
              <td><strong>Description:</strong></td>
              <td>{company.c_description}</td>
            </tr>
          </tbody>
        </table>

        <div className="btn-group">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/companyprofile/edit")}
          >
            Edit Profile
          </button>

          <button
            className="btn btn-danger"
            onClick={() => deleteCompany(company._id)}
          >
            Delete Profile
          </button>
        </div>

      </div>
    </section>
  );
}

export default CompanyProfile;