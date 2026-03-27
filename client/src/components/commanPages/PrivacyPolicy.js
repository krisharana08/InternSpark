import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../css/Homepage.css"; // or create separate CSS

function PrivacyPolicy() {
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();

    if (!checked) {
      alert("Please agree to the Privacy Policy before continuing.");
      return;
    }

    navigate("/");
  };

  return (
    <div className="container my-5">
      <h1 className="mb-4">Privacy Policy</h1>

      <h4>1. Information We Collect</h4>
      <ul>
        <li>Personal Details: Name, Email, Contact Number, Address, Educational Background, Resume.</li>
        <li>Usage Data: IP address, browser type, pages visited, time spent on pages.</li>
      </ul>

      <h4>2. How We Use Your Information</h4>
      <ul>
        <li>To create and manage your account.</li>
        <li>To connect students with recruiters.</li>
        <li>To improve website performance and security.</li>
        <li>To send important updates or job alerts.</li>
      </ul>

      <h4>3. Data Sharing</h4>
      <p>
        We share your data only with recruiters (if you apply for their jobs) and service providers.
        We do not sell your personal data.
      </p>

      <h4>4. Data Security</h4>
      <p>
        We use encryption and secure servers to protect your information, but no system is 100% secure.
      </p>

      <h4>5. Cookies</h4>
      <p>
        We use cookies to enhance your browsing experience and store your preferences.
      </p>

      <h4>6. Your Rights</h4>
      <ul>
        <li>Update or delete your account details.</li>
        <li>Request a copy of your personal data stored with us.</li>
      </ul>

      <h4>7. Changes to Privacy Policy</h4>
      <p>
        We may update this Privacy Policy from time to time. Continued use means you accept the updated policy.
      </p>

      <div className="form-check my-3">
        <input
          type="checkbox"
          className="form-check-input"
          id="agree"
          checked={checked}
          onChange={() => setChecked(!checked)}
        />
        <label className="form-check-label" htmlFor="agree">
          I agree.
        </label>
      </div>

      <button className="btn btn-primary" onClick={handleContinue}>
        Continue
      </button>
    </div>
  );
}

export default PrivacyPolicy;
