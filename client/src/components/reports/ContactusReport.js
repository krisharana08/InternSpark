import React, { useEffect, useState } from "react";
import API from "../../api";

function ContactusReport() {

  const [contacts, setContacts] = useState([]);
  const [allContacts, setAllContacts] = useState([]);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

// Load contacts
  useEffect(() => {
  fetchContacts();
  }, []);

  const fetchContacts = async () => {
  try {
  const res = await API.get("/contact/report");
  setContacts(res.data);
  setAllContacts(res.data);
  } catch (error) {
  console.error("Error loading contacts:", error);
  }
  };

  // Apply date filter
  const applyFilter = () => {


  let filtered = [...allContacts];

  if (fromDate) {
    const from = new Date(fromDate);
    filtered = filtered.filter(c => new Date(c.created_date) >= from);
  }

  if (toDate) {
    const to = new Date(toDate);
    filtered = filtered.filter(c => new Date(c.created_date) <= to);
  }

  setContacts(filtered);


  };

  const removeFilter = () => {
  setFromDate("");
  setToDate("");
  setContacts(allContacts);
  };

  const getInitial = (name) => {
  if (!name) return "?";
  return name.charAt(0).toUpperCase();
  };

  return (


  <div className="mt-4" style={{ marginLeft: "22%", marginRight: "7%" }}>

    <h2 className="mb-4">Contact Us Report</h2>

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

          <button
            className="btn btn-primary me-2"
            onClick={applyFilter}
          >
            Apply Filter
          </button>

          <button
            className="btn btn-secondary"
            onClick={removeFilter}
          >
            Remove Filter
          </button>

        </div>

      </div>

    </div>

    <div className="row g-4">

      {contacts.length > 0 ? (

        contacts.map((c) => (

          <div className="col-md-6 col-lg-4" key={c._id}>

            <div
              className="card shadow border-0"
              style={{ borderRadius: "20px" }}
            >

              <div className="card-body p-4">

                <div className="d-flex align-items-center mb-3">

                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      backgroundColor: "#0d6efd20",
                      width: "50px",
                      height: "50px",
                      fontWeight: "bold",
                      fontSize: "18px"
                    }}
                  >
                    {getInitial(c.name)}
                  </div>

                  <div>
                    <h5 className="mb-0">{c.name}</h5>
                    <small className="text-muted">{c.email}</small>
                  </div>

                </div>

                <p className="text-secondary">
                  {c.message}
                </p>

                <small className="text-muted">
                  {new Date(c.created_date).toLocaleDateString()}
                </small>

              </div>

            </div>

          </div>

        ))

      ) : (

        <div className="col-12 text-center">
          <div className="alert alert-info">
            No Contact Messages Found
          </div>
        </div>

      )}

    </div>

  </div>


  );

}

export default ContactusReport;
