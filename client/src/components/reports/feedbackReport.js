import React, { useEffect, useState } from "react";
import API from "../../api";

function FeedbackReport() {

const [feedbacks, setFeedbacks] = useState([]);
const [allFeedbacks, setAllFeedbacks] = useState([]);
const [fromDate, setFromDate] = useState("");
const [toDate, setToDate] = useState("");

useEffect(() => {
const fetchFeedbacks = async () => {
try {
const res = await API.get("/feedback/report");
setFeedbacks(res.data);
setAllFeedbacks(res.data);
} catch (error) {
console.error(error);
}
};

fetchFeedbacks();

}, []);

useEffect(() => {

let filtered = [...allFeedbacks];

if (fromDate) {
  const from = new Date(fromDate);
  filtered = filtered.filter(fb => new Date(fb.created_date) >= from);
}

if (toDate) {
  const to = new Date(toDate);
  filtered = filtered.filter(fb => new Date(fb.created_date) <= to);
}

setFeedbacks(filtered);

}, [fromDate, toDate, allFeedbacks]);

const removeFilters = () => {
setFromDate("");
setToDate("");
setFeedbacks(allFeedbacks);
};

const getInitials = (name) => {
if (!name) return "?";
return name.charAt(0).toUpperCase();
};

return (

<div className="mt-4" style={{ marginLeft: "22%", marginRight: "7%" }}>

  <h2 className="mb-4">Feedback Report</h2>

  <div className="card p-3 mb-4">
    <div className="row align-items-end">

      <div className="col-md-4">
        <label>From Date</label>
        <input
          type="date"
          className="form-control"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
      </div>

      <div className="col-md-4">
        <label>To Date</label>
        <input
          type="date"
          className="form-control"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>

      <div className="col-md-4 mt-2">
        <button className="btn btn-secondary" onClick={removeFilters}>
          Remove Filter
        </button>
      </div>

    </div>
  </div>

  <div className="row g-4">

    {feedbacks.length > 0 ? (

      feedbacks.map((fb) => (

        <div className="col-md-6 col-lg-4 d-flex" key={fb._id}>

          <div
            className="card shadow border-0 w-100"
            style={{
              borderRadius: "20px",
              backgroundColor: "#ffffff"
            }}
          >

            <div className="card-body d-flex flex-column p-4">

              <div className="d-flex align-items-center mb-3">

                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    backgroundColor: "#0d6efd20",
                    color: "#0d1b2a",
                    width: "50px",
                    height: "50px",
                    fontSize: "1.3rem",
                    fontWeight: "bold"
                  }}
                >
                  {getInitials(fb.name)}
                </div>

                <div>
                  <h5 className="mb-0" style={{ fontWeight: "bold", color: "#0d1b2a" }}>
                    {fb.name}
                  </h5>
                  <p className="text-muted small mb-0">{fb.email}</p>
                </div>

              </div>

              <h6 className="text-primary fw-bold">{fb.subject}</h6>

              <p className="text-secondary flex-grow-1">{fb.message}</p>

              <small className="text-muted">
                {fb.created_date ? new Date(fb.created_date).toLocaleDateString() : "N/A"}
              </small>

            </div>

          </div>

        </div>

      ))

    ) : (

      <div className="col-12 text-center">
        <div className="alert alert-info">
          No Feedback Found
        </div>
      </div>

    )}

  </div>

</div>

);
}

export default FeedbackReport;