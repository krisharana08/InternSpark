import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api";

function ApplyInternship() {
  const { internId } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [studentId, setStudentId] = useState(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("userSession");

    if (!storedUser) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    const user = JSON.parse(storedUser);

    if (user.userType !== "Student") {
      alert("Please login as a student!");
      navigate("/login");
      return;
    }

    const detectedId = user._id || user.id || user.studentId;

    if (!detectedId) {
      alert("Student ID missing in session!");
      console.log("Session Data:", user);
      return;
    }

    setStudentId(detectedId);
  }, [navigate]);

  // ✅ FILE VALIDATION
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      alert("Please select resume");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    // Check file type
    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF/DOC/DOCX allowed");
      e.target.value = "";
      return;
    }

    // Check file size (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert("File size exceeds limit (5MB)");
      e.target.value = "";
      return;
    }

    setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const session = JSON.parse(sessionStorage.getItem("userSession"));

    if (!session || session.userType !== "Student") {
      alert("Please login as student.");
      navigate("/login");
      return;
    }

    const studentId = session._id || session.id || session.studentId;

    if (!studentId) {
      alert("Student ID not found in session.");
      console.log("Session Data:", session);
      return;
    }

    // ✅ CHECK IF FILE SELECTED
    if (!resume) {
      alert("Please select resume");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("resume", resume);

      const uploadRes = await API.post(
        "/upload/resume",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const newApplication = {
        internship: internId,
        student: studentId,
        resume_link: uploadRes.data.filePath
      };

      console.log("Sending:", newApplication);

      await API.post("/applications", newApplication);

      alert("Application submitted successfully!");
      navigate("/showcompany");

    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
      alert("Something went wrong.");
    }
  };

  return (
    <div
      className="mt-5 p-4 shadow rounded bg-light"
      style={{ maxWidth: "600px", margin: "auto" }}
    >
      <h2 className="text-center mb-4 fw-bold">Upload Your Resume</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label fw-semibold">
            Select Resume (PDF)
          </label>
          <input
            type="file"
            className="form-control"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit Application
        </button>

        <button
          type="button"
          className="btn btn-secondary w-100 mt-2"
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default ApplyInternship;