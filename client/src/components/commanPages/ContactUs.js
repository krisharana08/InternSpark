import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import API from "../../api";

function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle submit
    const handleSubmit = async (e) => {
      e.preventDefault();

      if (!form.name || !form.email || !form.message) {
        alert("Please fill all fields!");
        return;
      }

      try {
        const res = await API.post("/contact", form);

        if (res.status === 201) {
          alert("Message sent successfully!");
          setForm({ name: "", email: "", message: "" });
          navigate("/contact");
        }
      } catch (error) {
        alert("Error sending message!");
      }
    };


  return (
    <div style={{ backgroundColor: "rgb(220,235,246)", minHeight: "94vh" }}>
      {/* Left side (Contact Info) */}
      <div className="container-fluid">
        <div
          style={{
            width: "27%",
            height: "690px",
            backgroundColor: "#003366",
          }}
        ></div>

        <div
          className="text-white"
          style={{
            display: "flex",
            marginTop: "-470px",
            width: "30%",
            marginLeft: "10%",
            fontSize: "20px",
            backgroundColor: "#0C243D",
            padding: "20px",
       
          }}
        >
          <div>
            <div className="row mb-3">
              <div className="col-4">
                <img src="./images/emicon.jpg" height="40px" width="40px" alt="" />
              </div>
              <div className="col-8">internspark@gmail.com</div>
            </div>
            <div className="row mb-3">
              <div className="col-4">
                <img src="./images/phone_call.png" height="42px" width="42px" alt="" />
              </div>
              <div className="col-8">+91 9856667303</div>
            </div>
            <div className="row mb-3">
              <div className="col-4">
                <img src="./images/instaicon.png" height="40px" width="40px" alt="" />
              </div>
              <div className="col-8">@internSpark_2020</div>
            </div>
            <div className="row mb-3">
              <div className="col-4">
                <img src="./images/facebookicon.png" height="40px" width="40px" alt="" />
              </div>
              <div className="col-8">internSpark_2020</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side (Form) */}
      <div style={{ marginLeft: "45%", marginTop: "-350px", color: "rgb(30,30,122)" }}>
        <h1>We'd Love To Hear From You</h1>
        <p>Leave a Message below, and we'll get back to you as soon as possible</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control"
              style={{ width: "40%" }}
            />
          </div>

          <div className="form-group mb-3">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control"
              style={{ width: "40%" }}
            />
          </div>

          <div className="form-group mb-4">
            <label>Message</label>
            <textarea
              name="message"
              rows="3"
              value={form.message}
              onChange={handleChange}
              className="form-control"
              style={{ width: "40%" }}
              placeholder="Write text here..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn text-light"
            style={{ backgroundColor: "rgb(30,30,122)" }}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactUs;
