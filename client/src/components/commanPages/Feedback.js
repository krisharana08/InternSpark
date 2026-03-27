import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import API from "../../api";

function Feedback() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const navigate = useNavigate();


  // handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/feedback", form);

      if (res.status === 201) {
        alert("Your Feedback Successfully Submitted!");
        setForm({ name: "", email: "", subject: "", message: "" });
        navigate("/feedback");
      }
    } catch (error) {
      alert("Error saving feedback");
      console.error(error);
    }
  };


  return (
    <div className="container-fluid" style={{ backgroundColor: "#f0f8ff", minHeight: "100vh", padding: "30px 0" }}>
      <div
        className="f1 mx-auto p-4"
        style={{
          backgroundColor: "white",
          border: "2px solid grey",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          width: "45%",
          marginTop:"6%",
        }}
      >
        <h2 className="text-center mb-4">Give Your Feedback</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-2">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="form-group mb-2">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="form-group mb-2">
            <label>Subject:</label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="form-group mb-3">
            <label>Message:</label>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              className="form-control"
              placeholder="Write Message Here..."
            />
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary px-4">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Feedback;
