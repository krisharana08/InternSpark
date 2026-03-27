import React, { useState } from "react";
import "../css/Registration.css";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // simple password match check
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // store all form data in cookies 
    Object.entries(formData).forEach(([key, value]) => {
      Cookies.set(key, value, { expires: 1 }); // expires in 1 day
    });

    alert("Registration successful!");

    // navigate based on user role
    if (formData.role === "Company") {
      navigate("/companyprofilecreate");
    } else if (formData.role === "Student") {
      navigate("/studentprofile");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="registration-container">
      <div className="registration-box">
        <div className="form-section">
          <h2>Registration</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                - Select User Type -
              </option>
              <option value="Company">Company</option>
              <option value="Student">Student</option>
            </select>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <button type="submit">Registration</button>
          </form>
        </div>

        <div className="image-section">
          <img src="../images/back1.jpg" alt="Registration Illustration" />
        </div>
      </div>
    </div>
  );
}

export default Registration;
