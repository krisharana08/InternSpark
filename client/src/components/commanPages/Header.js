import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../css/HeaderComman.css";
import weblogo from "../../images/web_logo.png";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="header-container fixed-top">
      <div className="header-inner d-flex align-items-center justify-content-between">

        {/* Logo */}
        <div className="logo-section d-flex align-items-center">
          <img src={weblogo} alt="InternSpark Logo" className="logo-img" />
        </div>

        {/* Navigation */}
        <ul className="nav-links d-flex align-items-center mb-0">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/aboutus">About Us</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
          <li><Link to="/feedback">Feedback</Link></li>
        </ul>

        {/* Buttons Section */}
        <div className="btn-section d-flex align-items-center">

          {/* Registration Dropdown */}
          <div className="dropdown me-2">
            <button
              className="btn btn-light dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              
            >
              Registration
            </button>

            <ul className="dropdown-menu">
              <li>
                <Link className="dropdown-item" to="/studentprofile">
                  Register as Student
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/companyprofilecreate">
                  Register as Company
                </Link>
              </li>
            </ul>
          </div>

          {/* Login Button */}
          <button className="btn btn-light" >
            <Link to="/login" className="login">Login</Link>
          </button>

        </div>
      </div>
    </div>
  );
}

export default Header;