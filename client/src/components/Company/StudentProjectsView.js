import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api";

function StudentProjectsView() {

  const { studentId } = useParams();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await API.get(`/projects/${studentId}`);
      setProjects(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="mt-4"
      style={{ marginLeft: "20%", marginRight: "10%" }}
    >
      <h3 className="mb-4 text-primary fw-bold">
        📁 Student Projects
      </h3>

      {/* Loading */}
      {loading ? (
        <p className="text-muted">Loading projects...</p>
      ) : projects.length === 0 ? (
        // 📭 No projects message
        <div className="alert alert-info">
          This student has not added any projects yet.
        </div>
      ) : (
        <div className="row">
          {projects.map((p) => (
            <div className="col-md-4" key={p._id}>
              <div className="card shadow-sm border-0 mb-3 h-100">
                <div className="card-body">

                  <h5 className="fw-bold text-dark">
                    {p.p_title}
                  </h5>

                  <p className="text-muted">
                    {p.p_description}
                  </p>

                  {/* ✅ Show link only if exists */}
                  {p.p_link && p.p_link.trim() !== "" && (
                    <a
                      href={p.p_link}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-primary"
                    >
                      🔗 View Project
                    </a>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentProjectsView;