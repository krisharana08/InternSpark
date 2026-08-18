import React, { useEffect, useState } from "react";
import API from "../../api"; // your api.js
import { useNavigate } from "react-router-dom";

function ProfileEdit() {
  const [company, setCompany] = useState({});
  const [logoFile, setLogoFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const session = JSON.parse(sessionStorage.getItem("userSession"));

  // 🔹 Fetch Company Data
  useEffect(() => {
  const fetchCompany = async () => {
    try {
      const sessionData = JSON.parse(sessionStorage.getItem("userSession"));

      if (!sessionData?._id) {
        console.log("Company ID not found in session");
        return;
      }

      const res = await API.get(`/companies/${sessionData._id}`);
      setCompany(res.data);

      if (res.data.c_logo) {
        setPreview(`https://internspark-backend.onrender.com/${res.data.c_logo}`);
      }

    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  fetchCompany();
}, []);

  // 🔹 Handle Input Change
  const handleChange = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };

  // 🔹 Handle Logo Change
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    setLogoFile(file);
    setPreview(URL.createObjectURL(file));
  };


  // 🔹 Handle Submit
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    let logoPath = company.c_logo;

    if (logoFile) {
      const formData = new FormData();
      formData.append("logo", logoFile);

      const uploadRes = await API.post(
        `/upload-company`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      logoPath = uploadRes.data.company.logoPath;
    }

    const updatedCompany = {
  ...company,
  c_logo: logoPath,
};

// 🔐 Only send password if user entered new one
if (newPassword && newPassword.trim() !== "") {
  updatedCompany.c_pwd = newPassword;
} else {
  delete updatedCompany.c_pwd; // ❗ very important
}

    await API.put(`/companies/${company._id}`, updatedCompany);

    alert("Profile Updated Successfully!");
    navigate("/companyprofile");

  } catch (error) {
  console.log("ERROR:", error.response?.data);
  alert(error.response?.data?.message || "Something went wrong!");

  }
};

  return (
    <div className=" mt-4" style={{width:"60%", marginLeft:"20%"}} >
      <h2>Edit Company Profile</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="c_name"
          value={company.c_name || ""}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Company Name"
        />

        <input
          name="c_email"
          value={company.c_email || ""}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Email"
        />

       <input
  type="password"
  value={newPassword}
  onChange={(e) => setNewPassword(e.target.value)}
  className="form-control mb-2"
  placeholder="Enter new password (optional)"
/>

        <input
          name="c_phone"
          value={company.c_phone || ""}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Phone"
        />

        <input
          name="c_website"
          value={company.c_website || ""}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Website"
        />

        <input
          name="c_address"
          value={company.c_address || ""}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Address"
        />

        <input
          name="c_type"
          value={company.c_type || ""}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Company Type"
        />

        <input
          type="date"
          name="c_date"
          value={company.c_date ? company.c_date.substring(0, 10) : ""}
          onChange={handleChange}
          className="form-control mb-2"
        />

        <textarea
          name="c_description"
          value={company.c_description || ""}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Description"
        />

        {/* 🔹 Logo Upload */}
        <input
          type="file"
          accept="image/*"
          onChange={handleLogoChange}
          className="form-control mb-2"
        />

        {preview && (
          <div className="mb-2">
            <img
              src={preview}
              alt="Logo Preview"
              width="120"
              style={{ borderRadius: "10px" }}
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary">
          Update Profile
        </button>

      </form>
    </div>
  );
}

export default ProfileEdit;