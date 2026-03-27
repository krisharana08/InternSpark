import { useEffect, useState } from "react";
import API from "../../api";

function StudentProjects() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    p_title: "",
    p_description: "",
    p_link: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  const user = JSON.parse(sessionStorage.getItem("userSession"));
  const studentId = user?._id;

  // 📥 Load Projects
  const loadProjects = async () => {
    try {
      if (!studentId) return;

      const res = await API.get(`/projects/${studentId}`);
      setProjects(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // ✅ Validation
  const validate = () => {
    let newErrors = {};

    if (!formData.p_title.trim()) {
      newErrors.p_title = "Title is required";
    } else if (formData.p_title.length < 3) {
      newErrors.p_title = "Title must be at least 3 characters";
    }

    if (!formData.p_description.trim()) {
      newErrors.p_description = "Description is required";
    } else if (formData.p_description.length < 10) {
      newErrors.p_description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ➕ Add / ✏️ Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      if (editingId) {
        await API.put(`/projects/${editingId}`, formData);
        setEditingId(null);
      } else {
        await API.post("/projects", {
          ...formData,
          studentId
        });
      }

      setFormData({
        p_title: "",
        p_description: "",
        p_link: ""
      });

      setErrors({});
      loadProjects();

    } catch (err) {
      console.log(err);
    }
  };

  // ✏️ Edit
  const handleEdit = (p) => {
    setFormData({
      p_title: p.p_title,
      p_description: p.p_description,
      p_link: p.p_link
    });
    setEditingId(p._id);
    setErrors({});
  };

  // ❌ Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;

    try {
      await API.delete(`/projects/${id}`);
      loadProjects();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="mt-4" style={{ marginLeft: "20%", marginRight: "10%" }}>
      
      <h3 className="mb-4 fw-bold text-primary"> My Projects</h3>

      {/* FORM CARD */}
      <div className="card shadow-lg p-4 mb-4 border-0">
        <h5 className="mb-3">
          {editingId ? "✏️ Edit Project" : "➕ Add New Project"}
        </h5>

        <form onSubmit={handleSubmit}>
          
          {/* TITLE */}
          <input
            type="text"
            placeholder="Project Title"
            className={`form-control mb-1 ${errors.p_title && "is-invalid"}`}
            value={formData.p_title}
            onChange={(e) =>
              setFormData({ ...formData, p_title: e.target.value })
            }
          />
          {errors.p_title && (
            <div className="text-danger mb-2">{errors.p_title}</div>
          )}

          {/* DESCRIPTION */}
          <textarea
            placeholder="Project Description"
            className={`form-control mb-1 ${errors.p_description && "is-invalid"}`}
            value={formData.p_description}
            onChange={(e) =>
              setFormData({ ...formData, p_description: e.target.value })
            }
          />
          {errors.p_description && (
            <div className="text-danger mb-2">{errors.p_description}</div>
          )}

          {/* LINK */}
          <input
            type="text"
            placeholder="Project Link (optional)"
            className="form-control mb-3"
            value={formData.p_link}
            onChange={(e) =>
              setFormData({ ...formData, p_link: e.target.value })
            }
          />

          <button className="btn btn-primary px-4">
            {editingId ? "Update Project" : "Add Project"}
          </button>
        </form>
      </div>

      {/* PROJECT LIST */}
      <div className="row">
        {projects.length === 0 ? (
          <p className="text-muted">No projects added yet.</p>
        ) : (
          projects.map((p) => (
            <div className="col-md-4" key={p._id}>
              <div className="card shadow-sm border-0 mb-3 h-100">
                <div className="card-body">
                  
                  <h5 className="fw-bold text-dark">{p.p_title}</h5>
                  <p className="text-muted">{p.p_description}</p>

                  {p.p_link && (
                    <a
                      href={p.p_link}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-primary mb-2"
                    >
                      🔗 View Project
                    </a>
                  )}

                  <div className="d-flex justify-content-between mt-2">
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleEdit(p)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(p._id)}
                    >
                      🗑 Delete
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default StudentProjects;