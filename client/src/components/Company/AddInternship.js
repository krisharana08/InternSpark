import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api";
import "bootstrap/dist/css/bootstrap.min.css";

function AddInternship() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    stipend: "",
    duration: "",
    eligibility: "",
    location: ""
  });

  const [errors, setErrors] = useState({}); // ✅ added

  // Handle input change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // remove error while typing
    setErrors({ ...errors, [name]: "" });
  };

  // ✅ VALIDATION FUNCTION
  const validateForm = () => {

    let newErrors = {};

    // Title
    if (!formData.title) {
      newErrors.title = "Please enter title";
    } else if (!/^[A-Za-z\s]+$/.test(formData.title)) {
      newErrors.title = "Title should contain characters only";
    }

    // Description
    if (!formData.description) {
      newErrors.description = "Please enter description";
    } else if (formData.description.length < 10) {
      newErrors.description = "Description too short";
    }

    // Stipend
    if (!formData.stipend) {
      newErrors.stipend = "Please enter stipend";
    } else if (!/^[0-9]+$/.test(formData.stipend)) {
      newErrors.stipend = "Only numbers allowed";
    } else if (Number(formData.stipend) < 0) {
      newErrors.stipend = "Stipend cannot be negative";
    }

    // Duration
    if (!formData.duration) {
      newErrors.duration = "Please enter duration";
    } else if (!/^[0-9]+\s?(Months?|Weeks?)$/i.test(formData.duration)) {
      newErrors.duration = "Enter proper duration format (e.g. 3 Months)";
    }

    // Location
    if (!formData.location) {
      newErrors.location = "Please enter location";
    } else if (!/^[A-Za-z\s]+$/.test(formData.location)) {
      newErrors.location = "Only alphabets allowed";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) return; // ✅ validation check

    try {

      const session =
        JSON.parse(sessionStorage.getItem("userSession"));

      if (!session) {
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }

      const companyRes =
        await API.get(`/companies?email=${session.email}`);

      const company = companyRes.data;

      if (!company || !company._id) {
        alert("Company not found");
        return;
      }

      const newInternship = {
        company: company._id,
        title: formData.title,
        description: formData.description,
        stipend: Number(formData.stipend),
        duration: formData.duration,
        elegibility: formData.eligibility,
        created_date: new Date()
      };

      await API.post("/internships", newInternship);

      alert("Internship added successfully");

      navigate("/companyinternship");

    } catch (error) {
      console.error(error);
      alert("Failed to add internship");
    }
  };

  return (

    <div className="card shadow p-4 mx-auto mt-5 mb-5"
         style={{ maxWidth: "600px" }}>

      <h3 className="text-center mb-2">
        Add Internship
      </h3>

      <form onSubmit={handleSubmit}>

        {/* Title */}
        <div className="mb-2">
          <label className="form-label">Title</label>
          <input
            type="text"
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <small style={{ color: "red" }}>{errors.title}</small>}
        </div>

        {/* Description */}
        <div className="mb-2">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="3"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && <small style={{ color: "red" }}>{errors.description}</small>}
        </div>

        {/* Stipend */}
        <div className="mb-2">
          <label className="form-label">Stipend</label>
          <input
            type="number"
            name="stipend"
            className="form-control"
            value={formData.stipend}
            onChange={handleChange}
          />
          {errors.stipend && <small style={{ color: "red" }}>{errors.stipend}</small>}
        </div>

        {/* Duration */}
        <div className="mb-2">
          <label className="form-label">Duration</label>
          <input
            type="text"
            name="duration"
            className="form-control"
            value={formData.duration}
            onChange={handleChange}
          />
          {errors.duration && <small style={{ color: "red" }}>{errors.duration}</small>}
        </div>

        {/* Eligibility */}
        <div className="mb-2">
          <label className="form-label">Eligibility</label>
          <input
            type="text"
            name="eligibility"
            className="form-control"
            value={formData.eligibility}
            onChange={handleChange}
          />
          {errors.eligibility && <small style={{ color: "red" }}>{errors.eligibility}</small>}
        </div>

        {/* Location */}
        <div className="mb-2">
          <label className="form-label">Location</label>
          <input
            type="text"
            name="location"
            className="form-control"
            value={formData.location}
            onChange={handleChange}
          />
          {errors.location && <small style={{ color: "red" }}>{errors.location}</small>}
        </div>

        {/* Submit */}
        <div className="text-center">
          <button type="submit" className="btn btn-success px-4">
            Add Internship
          </button>
        </div>

      </form>

    </div>
  );
}

export default AddInternship;