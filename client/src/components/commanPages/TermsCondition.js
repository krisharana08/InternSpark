import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function TermsCondition() {
  const [checked, setChecked] = useState(false);
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();

    if (!checked) {
      alert("Please agree to the Terms & Conditions before continuing.");
      return;
    }

    navigate("/");
  };

  return (
    <div className="container my-5">
      <h1 className="mb-4">Terms & Conditions</h1>

      <h4>1. Introduction</h4>
      <p>
        Welcome to InternSpark. By accessing or using our website, you agree
        to be bound by these Terms & Conditions. If you do not agree, you may
        not use the platform.
      </p>

      <h4>2. Definitions</h4>
      <p>
        "Website" refers to InternSpark, the internship/job portal.<br />
        "User" refers to anyone who accesses or uses the website, including
        Students, Recruiters, and Admins.<br />
        "We", "Our", "Us" refers to the InternSpark team.
      </p>

      <h4>3. User Responsibilities</h4>
      <ul>
        <li>Provide accurate and complete information during registration.</li>
        <li>Maintain the confidentiality of login credentials.</li>
        <li>Avoid posting false or offensive content.</li>
        <li>Use the platform only for lawful purposes.</li>
      </ul>

      <h4>4. Platform Services</h4>
      <p>
        InternSpark connects students with companies offering internships and
        job opportunities. We do not guarantee job placement, interview calls,
        or employment.
      </p>

      <h4>5. Prohibited Activities</h4>
      <ul>
        <li>Uploading viruses or harmful code.</li>
        <li>Attempting to hack or disrupt website functionality.</li>
        <li>Misusing another user’s account.</li>
      </ul>

      <h4>6. Account Termination</h4>
      <p>
        We reserve the right to suspend or terminate accounts that violate
        our terms.
      </p>

      <h4>7. Limitation of Liability</h4>
      <p>
        We are not responsible for any false job postings, loss of data, or
        unauthorized access to accounts.
      </p>

      <h4>8. Changes to Terms</h4>
      <p>
        We may update these Terms at any time. Continued use of the platform
        means you accept the new terms.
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

      <button
        className="btn btn-primary"
        disabled={!checked}
        onClick={handleContinue}
      >
        Continue
      </button>
    </div>
  );
}

export default TermsCondition;
