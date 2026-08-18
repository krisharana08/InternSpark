import React, { useEffect, useState } from "react";
import "../../css/Homepage.css";
import API from "../../api";

import {
  FaBuilding,
  FaGraduationCap,
  FaClipboardList,
  FaLightbulb,
  FaRocket,
  FaHandsHelping
} from "react-icons/fa";

function Homepage() {

  const [stats, setStats] = useState({
    totalCompanies: 0,
    totalStudents: 0,
    totalInternships: 0,
    companies: []
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await API.get("/stats");
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    loadStats();
  }, []);

  return (

    <div className="hp-wrapper">

      {/* HERO */}
      <section className="hp-hero">
        <div className="hp-hero-overlay"></div>

        <div className="hp-hero-content">
          <h1>Find Your Dream Internship</h1>
          <p>
            Connecting talented students with innovative companies.
            Build your career with real-world experience.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="hp-stats">
        <h2>Platform Statistics</h2>

        <div className="hp-stats-grid">

          <div className="hp-card">
            <FaBuilding className="hp-icon" />
            <h3>{stats.totalCompanies}</h3>
            <p>Companies</p>
          </div>

          <div className="hp-card">
            <FaGraduationCap className="hp-icon" />
            <h3>{stats.totalStudents}</h3>
            <p>Students</p>
          </div>

          <div className="hp-card">
            <FaClipboardList className="hp-icon" />
            <h3>{stats.totalInternships}</h3>
            <p>Internships</p>
          </div>

        </div>
      </section>

      {/* COMPANIES */}
      <section className="hp-companies">
        <h2>Featured Companies</h2>

        <div className="hp-company-grid">
          {stats.companies.map((company, index) => (
            <div className="hp-company-card" key={index}>

              <img
                src={`https://internspark-backend.onrender.com/${company.c_logo}`}
                alt={company.c_name}
              />

              <h3>{company.c_name}</h3>
              <p>{company.c_type}</p>

              {company.c_website && (
                <a
                  href={
                    company.c_website.startsWith("http")
                      ? company.c_website
                      : `https://${company.c_website}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hp-link"
                >
                  Visit Website
                </a>
              )}

            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="hp-about">
        <h2>About Internship Finder</h2>
        <p>
          Internship Finder helps students discover valuable internship
          opportunities while helping companies connect with talented
          individuals. It bridges the gap between education and industry.
        </p>
      </section>

      {/* WHY CHOOSE */}
      <section className="hp-choose">
        <h2>Why Choose Us</h2>

        <div className="hp-choose-grid">

          <div className="hp-choose-card">
            <FaLightbulb className="hp-icon" />
            <h3>Innovative Opportunities</h3>
            <p>Explore internships across industries.</p>
          </div>

          <div className="hp-choose-card">
            <FaRocket className="hp-icon" />
            <h3>Career Growth</h3>
            <p>Gain real-world experience.</p>
          </div>

          <div className="hp-choose-card">
            <FaHandsHelping className="hp-icon" />
            <h3>Trusted Network</h3>
            <p>Connect with verified companies.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Homepage;