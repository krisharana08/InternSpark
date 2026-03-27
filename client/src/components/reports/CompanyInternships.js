import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api";

function CompanyInternships() {
  const { id } = useParams();

  const [internships, setInternships] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    stipend: "",
    duration: "",
    from: "",
    to: ""
  });

  // Fetch internships
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const res = await API.get(`/internships/company/${id}`);
        const data = res.data.map(item => ({
          ...item,
          created_date: item.created_date ? new Date(item.created_date) : null
        }));
        setInternships(data);
        setFilteredData(data);
      } catch (error) {
        console.error("Error fetching internships:", error);
      }
    };
    fetchInternships();
  }, [id]);

  // Live filter whenever filters or internships change
  useEffect(() => {
    const data = internships.filter(item => {
      // SEARCH (case-insensitive, matches first char too)
      const searchMatch =
        !filters.search ||
        (item.title && item.title.toLowerCase().includes(filters.search.toLowerCase())) ||
        (item.elegibility && item.elegibility.toLowerCase().includes(filters.search.toLowerCase()));

      // STIPEND numeric filter
      const stipendMatch =
        !filters.stipend || (item.stipend && Number(item.stipend) >= Number(filters.stipend));

      // DURATION filter: match the number in string
      const durationMatch =
        !filters.duration ||
        (item.duration && item.duration.match(/\d+/) && item.duration.match(/\d+/)[0] === filters.duration);

      // DATE filter
      const fromDate = filters.from ? new Date(filters.from) : null;
      const toDate = filters.to ? new Date(filters.to) : null;
      const createdDate = item.created_date;
      const fromMatch = !fromDate || (createdDate && createdDate >= fromDate);
      const toMatch = !toDate || (createdDate && createdDate <= toDate);

      return searchMatch && stipendMatch && durationMatch && fromMatch && toMatch;
    });

    setFilteredData(data);
  }, [filters, internships]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => setFilters({ search: "", stipend: "", duration: "", from: "", to: "" });

  const sortLatest = () => {
    const sorted = [...filteredData].sort(
      (a, b) => new Date(b.created_date) - new Date(a.created_date)
    );
    setFilteredData(sorted);
  };

  return (
    <div className=" mt-4" style={{ marginLeft: "22%", marginRight:'10%' }}>
      <h2 className="mb-3">Company Internship Report</h2>
      <h5 className="mb-3">
        Total Internships: <span className="badge bg-primary ms-2">{filteredData.length}</span>
      </h5>

      {/* FILTER CARD */}
      <div className="card shadow-sm p-4 mb-4">
        <div className="row">
          <div className="col-md-3">
            <label>Search</label>
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={handleChange}
              placeholder="Search..."
              className="form-control"
            />
          </div>
          <div className="col-md-2">
            <label>Stipend</label>
            <select name="stipend" value={filters.stipend} onChange={handleChange} className="form-select">
              <option value="">All</option>
              <option value="3000">3000+</option>
              <option value="5000">5000+</option>
              <option value="10000">10000+</option>
            </select>
          </div>
          <div className="col-md-2">
            <label>Duration</label>
            <select name="duration" value={filters.duration} onChange={handleChange} className="form-select">
              <option value="">All</option>
              <option value="1">1 Month</option>
              <option value="2">2 Months</option>
              <option value="3">3 Months</option>
              <option value="6">6 Months</option>
            </select>
          </div>
          <div className="col-md-2">
            <label>From</label>
            <input type="date" name="from" value={filters.from} onChange={handleChange} className="form-control" />
          </div>
          <div className="col-md-2">
            <label>To</label>
            <input type="date" name="to" value={filters.to} onChange={handleChange} className="form-control" />
          </div>
        </div>

        <div className="mt-3">
          <button className="btn btn-secondary me-2" onClick={resetFilters}>Reset</button>
          <button className="btn btn-dark" onClick={sortLatest}>Sort Latest</button>
        </div>
      </div>

      {/* TABLE */}
      <table className="table table-bordered table-striped">
        <thead style={{ backgroundColor: "#0b2d5c", color: "white" }}>
          <tr>
            <th>Title</th>
            <th>Duration</th>
            <th>Stipend</th>
            <th>Eligibility</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? filteredData.map(item => (
            <tr key={item._id}>
              <td>{item.title}</td>
              <td>{item.duration}</td>
              <td>{item.stipend}</td>
              <td>{item.elegibility}</td>
              <td>{item.created_date ? item.created_date.toLocaleDateString() : "N/A"}</td>
            </tr>
          )) : (
            <tr>
              <td colSpan="5" className="text-center">No Internships Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CompanyInternships;