import React from "react";
import "../../css/AboutUs.css"
import { FaLaptopCode, FaUsers, FaHandshake, FaBullseye } from "react-icons/fa";

function AboutUs() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>About <span>InternSpark</span></h1>
          <p>Your Gateway to Internships, Growth, and Real-World Learning.</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-section mission">
        <div className="about-content">
          <div className="about-text">
            <h2><FaBullseye className="icon" /> Our Mission</h2>
            <p>
              At <strong>InternSpark</strong>, our mission is to empower students
              and young professionals by connecting them with the right
              opportunities. We aim to simplify the process of finding quality
              internships and create a bridge between aspiring talent and top
              companies.
            </p>
          </div>
          <div className="about-image">
            <img src="../../images/cmetting.jpg" alt="Our Mission" />
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="about-section offer">
        <h2>What We Offer</h2>
        <div className="offer-grid">
          <div className="offer-card">
            <FaLaptopCode className="icon" />
            <h3>Tech Opportunities</h3>
            <p>
              Explore a wide range of internships in software development, web
              design, AI, and more.
            </p>
          </div>
          <div className="offer-card">
            <FaUsers className="icon" />
            <h3>Student-Centered Platform</h3>
            <p>
              Designed specifically for students to build resumes, apply easily,
              and gain experience.
            </p>
          </div>
          <div className="offer-card">
            <FaHandshake className="icon" />
            <h3>Trusted Companies</h3>
            <p>
              Partnered with leading organizations to provide authentic and
              meaningful internship experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="about-section vision">
        <div className="about-content reverse">
          <div className="about-image">
            <img src="../../images/team_img.jpg" alt="Our Vision" />
          </div>
          <div className="about-text">
            <h2><FaUsers className="icon" /> Our Vision</h2>
            <p>
              We envision a world where every student gains real-world exposure
              before graduation. <strong>InternSpark</strong> is not just a
              platform — it’s a community of learners, mentors, and employers
              driving growth together.
            </p>
          </div>
        </div>
      </section>

      
    </div>
  );
}

export default AboutUs;
