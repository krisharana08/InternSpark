import React, { useEffect, useState } from "react";
import API from "../api";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/AdDashboard.css";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

import { FaBuilding, FaGraduationCap, FaClipboardList, FaFileAlt } from "react-icons/fa";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ArcElement
);

function AdDashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalCompanies: 0,
    totalStudents: 0,
    totalInternships: 0,
    totalApplications: 0
  });

  const [recentInternships, setRecentInternships] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);

useEffect(() => {
  const auth = Cookies.get("auth");

  if (!auth) {
    navigate("/");
    return;
  }

  try {
    const parsedAuth = JSON.parse(auth);

    if (!parsedAuth.isLoggedIn) {
      navigate("/");
      return;
    }

    if (parsedAuth.userType !== "Admin") {
      navigate("/");
      return;
    }

    loadDashboard(parsedAuth);

  } catch (error) {
    navigate("/");
  }

}, [navigate]);

  const loadDashboard = async (auth) => {
    try {
      const res = await API.get("/admin/stats", {
        headers: {
          userType: auth.userType
        }
      });

      setStats(res.data.stats);
      setRecentInternships(res.data.recentInternships);
      setRecentApplications(res.data.recentApplications);

    } catch (error) {
      console.log(error);
    }
  };

  const barData = {
    labels: ["Companies", "Students", "Internships", "Applications"],
    datasets: [
      {
        label: "Platform Data",
        data: [
          stats.totalCompanies,
          stats.totalStudents,
          stats.totalInternships,
          stats.totalApplications
        ],
        backgroundColor: [
          "#4e73df",
          "#1cc88a",
          "#f6c23e",
          "#e74a3b"
        ]
      }
    ]
  };

  const doughnutData = {
    labels: ["Students", "Companies"],
    datasets: [
      {
        data: [stats.totalStudents, stats.totalCompanies],
        backgroundColor: ["#36b9cc", "#6f42c1"]
      }
    ]
  };

  return (
    <div id="content" className="container-fluid">

      <h2 className="dashboard-title">
        Admin Dashboard
      </h2>

      {/* CARDS */}

      <div className="row mt-4">

        <div className="col-md-3">
          <div className="dash-card card-blue">
            <FaBuilding className="card-icon"/>
            <h3>{stats.totalCompanies}</h3>
            <p>Total Companies</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="dash-card card-green">
            <FaGraduationCap className="card-icon"/>
            <h3>{stats.totalStudents}</h3>
            <p>Total Students</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="dash-card card-yellow">
            <FaClipboardList className="card-icon"/>
            <h3>{stats.totalInternships}</h3>
            <p>Total Internships</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="dash-card card-red">
            <FaFileAlt className="card-icon"/>
            <h3>{stats.totalApplications}</h3>
            <p>Total Applications</p>
          </div>
        </div>

      </div>


      {/* CHARTS */}

      <div className="row mt-5">

        <div className="col-md-8">

          <div className="chart-card">

            <h5 className="chart-title">Platform Overview</h5>

            <Bar data={barData}/>

          </div>

        </div>

        <div className="col-md-4">

          <div className="chart-card">

            <h5 className="chart-title">User Distribution</h5>

            <Doughnut data={doughnutData}/>

          </div>

        </div>

      </div>


      {/* TABLES */}

      <div className="row mt-5">

        <div className="col-md-6">

          <div className="table-card">

            <h5 className="table-title">Recent Internships</h5>

            <table className="table table-hover">

              <thead>
                <tr>
                  <th>Title</th>
                  <th>Stipend</th>
                  <th>Duration</th>
                </tr>
              </thead>

              <tbody>

                {recentInternships.map((i) => (

                  <tr key={i._id}>
                    <td>{i.title}</td>
                    <td>₹{i.stipend}</td>
                    <td>{i.duration}</td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>



        <div className="col-md-6">

          <div className="table-card">

            <h5 className="table-title">Recent Applications</h5>

            <table className="table table-hover">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Internship</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {recentApplications.map((a) => (

                  <tr key={a._id}>
                    <td>{a.student?.s_fullname}</td>
                    <td>{a.internship?.title}</td>
                    <td>
                      <span className={`status ${a.status.toLowerCase()}`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdDashboard;