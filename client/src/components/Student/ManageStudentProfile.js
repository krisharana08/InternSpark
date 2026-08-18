import React, { useEffect, useState } from "react";
import API from "../../api";
import "../../css/ManageStudentProfile.css";

function ManageStudentProfile() {
  const [student, setStudent] = useState({
    s_fullname: "",
    s_email: "",
    s_phone: "",
    s_address: "",
    s_gender: "",
    s_dob: "",
    s_profileImage: "",
  });

  const [preview, setPreview] = useState(null);
const [newPassword, setNewPassword] = useState("");
  // ===============================
  // Fetch Student
  // ===============================
 useEffect(() => {
  const session = JSON.parse(sessionStorage.getItem("userSession"));

  if (!session?._id) {
    alert("Please login first");
    return;
  }

  API.get(`/student/${session._id}`)
    .then((res) => {
      const data = res.data;

      // Format DOB for input field
      if (data.s_dob) {
        data.s_dob = data.s_dob.split("T")[0];
      }

      setStudent(data);

      if (data.s_profileImage) {
        setPreview(`https://internspark-backend.onrender.com/${data.s_profileImage}`);
      }
    })
    .catch((err) => console.error("Fetch error:", err));

}, []);

  // ===============================
  // Handle Input Change
  // ===============================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  // ===============================
  // Handle Image Upload
  // ===============================
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profileImage", file);

    try {
      const res = await API.post("/upload/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const imagePath = res.data.filePath;

      setStudent((prev) => ({
        ...prev,
        s_profileImage: imagePath,
      }));

      setPreview(`https://internspark-backend.onrender.com/${imagePath}`);
    } catch (err) {
      console.error("Image upload error:", err);
    }
  };

  // ===============================
  // Update Profile
  // ===============================
  const handleUpdate = () => {
  const updatedData = { ...student };

  // ✅ ADD THIS LINE (VERY IMPORTANT)
  if (newPassword) {
    updatedData.s_pwd = newPassword;
  }

  console.log("Sending data:", updatedData); // (for debug)

  API.put(`/student/${student._id}`, updatedData)
    .then(() => {
      alert("Profile updated successfully");
      setNewPassword(""); // clear password field
    })
    .catch((err) => console.error("Update error:", err));
};
  // ===============================
  // Delete Profile
  // ===============================
  const handleDelete = () => {
    if (window.confirm("Delete your profile?")) {
      API.delete(`/student/${student._id}`)
        .then(() => {
          alert("Profile deleted");
          sessionStorage.clear();
          window.location.href = "/";
        })
        .catch((err) => console.error("Delete error:", err));
    }
  };

  return (
    <div className="profile-container">
      <h3 className="profile-title">Manage Student Profile</h3>

      <div className="row g-3">

        <div className="col-md-6">
          <label>Full Name</label>
          <input
            type="text"
            name="s_fullname"
            value={student.s_fullname}
            onChange={handleChange}
            className="form-control"
          />
        </div>
         <div className="col-md-6">
          <label>Phone</label>
          <input
            type="text"
            name="s_phone"
            value={student.s_phone}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="col-md-6">
          <label>Email</label>
          <input
            type="email"
            name="s_email"
            value={student.s_email}
            className="form-control"
            disabled
          />
        </div>
<div className="col-md-6">
  <label>New Password</label>
  <input
    type="password"
    value={newPassword}
    onChange={(e) => setNewPassword(e.target.value)}
    className="form-control"
    placeholder="Enter new password (optional)"
  />
</div>
       

        <div className="col-md-12">
          <label>Address</label>
          <input
            type="text"
            name="s_address"
            value={student.s_address}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="col-md-6">
          <label>Gender</label>
          <select
            name="s_gender"
            value={student.s_gender}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        <div className="col-md-6">
          <label>Date of Birth</label>
          <input
            type="date"
            name="s_dob"
            value={student.s_dob || ""}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="col-md-12">
          <label>Profile Image</label>
          <input
            type="file"
            className="form-control"
            onChange={handleImageUpload}
          />
          {preview && (
            <img
              src={preview}
              alt="Profile"
              className="profile-image-preview"
            />
          )}
        </div>

      </div>

      <div className="d-flex justify-content-between mt-4">
        <button
          className="profile-btn profile-btn-update"
          onClick={handleUpdate}
        >
          Update Profile
        </button>

        <button
          className="profile-btn profile-btn-delete"
          onClick={handleDelete}
        >
          Delete Profile
        </button>
      </div>
    </div>
  );
}

export default ManageStudentProfile;