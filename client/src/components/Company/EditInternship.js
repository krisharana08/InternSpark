import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";
import "bootstrap/dist/css/bootstrap.min.css";

function EditInternship() {

  const { internship_id } = useParams();
  const navigate = useNavigate();

  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);

  const [errors, setErrors] = useState({}); 

  // Fetch internship
  useEffect(() => {

    const fetchInternship = async () => {

      try {
        const res = await API.get(`/internships/${internship_id}`);
        setInternship(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }

    };

    fetchInternship();

  }, [internship_id]);

  if (loading)
    return <div className="text-center mt-5">Loading...</div>;

  if (!internship)
    return <div className="text-center mt-5">Internship not found</div>;

  // Handle change
  const handleChange = (e) => {

    const { name, value } = e.target;

    setInternship({
      ...internship,
      [name]: value
    });

    setErrors({ ...errors, [name]: "" }); // ✅ remove error

  };

  // ✅ VALIDATION
  const validateForm = () => {

    let newErrors = {};

    // Title
    if (!internship.title) {
      newErrors.title = "Please enter title";
    } else if (!/^[A-Za-z\s]+$/.test(internship.title)) {
      newErrors.title = "Title should contain characters only";
    }

    // Description
    if (!internship.description) {
      newErrors.description = "Please enter description";
    } else if (internship.description.length < 10) {
      newErrors.description = "Description too short";
    }

    // Stipend
    if (!internship.stipend) {
      newErrors.stipend = "Please enter stipend";
    } else if (!/^[0-9]+$/.test(internship.stipend)) {
      newErrors.stipend = "Only numbers allowed";
    } else if (Number(internship.stipend) < 0) {
      newErrors.stipend = "Stipend cannot be negative";
    }

    // Duration
    if (!internship.duration) {
      newErrors.duration = "Please enter duration";
    } else if (!/^[0-9]+\s?(Months?|Weeks?)$/i.test(internship.duration)) {
      newErrors.duration = "Enter proper duration format (e.g. 3 Months)";
    }

    // Eligibility
    if (!internship.elegibility) {
      newErrors.elegibility = "Please enter eligibility";
    } else if (!/^[A-Za-z\s]+$/.test(internship.elegibility)) {
      newErrors.elegibility = "Only alphabets allowed";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;

  };

  // Submit
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) return; // ✅ stop if invalid

    try {

      const updatedData = {
        title: internship.title,
        description: internship.description,
        stipend: Number(internship.stipend),
        duration: internship.duration,
        elegibility: internship.elegibility
      };

      await API.put(`/internships/${internship._id}`, updatedData);

      alert("Internship updated successfully");
      navigate("/companyinternship");

    } catch (error) {
      console.error(error);
      alert("Update failed");
    }

  };

  return (

    <div
      className="card shadow-lg border-0 rounded-3"
      style={{
        marginTop: "60px",
        marginBottom: "100px",
        marginLeft: "30%",
        width: "40%"
      }}
    >

      <div className="card-body">

        <center>
          <h2 className="mt-4 mb-4">
            Edit Internship
          </h2>
        </center>

        <form onSubmit={handleSubmit}>

          {/* Title */}
          <div className="form-group mb-2">
            <label>Title:</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={internship.title || ""}
              onChange={handleChange}
            />
            {errors.title && <small style={{ color: "red" }}>{errors.title}</small>}
          </div>

          {/* Description */}
          <div className="form-group mb-2">
            <label>Description:</label>
            <textarea
              name="description"
              className="form-control"
              rows="3"
              value={internship.description || ""}
              onChange={handleChange}
            />
            {errors.description && <small style={{ color: "red" }}>{errors.description}</small>}
          </div>

          {/* Stipend */}
          <div className="form-group mb-2">
            <label>Stipend:</label>
            <input
              type="number"
              name="stipend"
              className="form-control"
              value={internship.stipend || ""}
              onChange={handleChange}
            />
            {errors.stipend && <small style={{ color: "red" }}>{errors.stipend}</small>}
          </div>

          {/* Duration */}
          <div className="form-group mb-2">
            <label>Duration:</label>
            <input
              type="text"
              name="duration"
              className="form-control"
              value={internship.duration || ""}
              onChange={handleChange}
            />
            {errors.duration && <small style={{ color: "red" }}>{errors.duration}</small>}
          </div>

          {/* Eligibility */}
          <div className="form-group mb-2">
            <label>Eligibility:</label>
            <input
              type="text"
              name="elegibility"
              className="form-control"
              value={internship.elegibility || ""}
              onChange={handleChange}
            />
            {errors.elegibility && <small style={{ color: "red" }}>{errors.elegibility}</small>}
          </div>

          <center>
            <button
              type="submit"
              className="btn btn-primary btn-lg mt-4"
            >
              Update Internship
            </button>
          </center>

        </form>

      </div>

    </div>

  );

}

export default EditInternship;