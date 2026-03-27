import 'bootstrap/dist/css/bootstrap.min.css';
import '../index.css';
import { useEffect, useState } from "react";
import API from "../api"
import "../css/header.css";
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

function FeedbackDisplay() {
    const [feedback, setFeedback] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const loadFeedback = async () => {
    try {
        const res = await API.get("/admin/feedback");
        setFeedback(res.data);
        setError(null);
    } catch (err) {
        console.error("Error fetching feedback:", err);
        setError("Failed to load feedback.");
    }
    };

    useEffect(() => {
        // Check cookie
        const auth = Cookies.get("auth");
        if (!auth) {
            navigate("/");  // back to login
        } else {
            loadFeedback();
        }
    }, [navigate]);

    const getInitials = (name) => {
        if (!name) return '?';
        return name.charAt(0).toUpperCase();
    };

    return (
        <div 
            className="container-fluid py-5" 
            style={{ 
                minHeight: "100vh", 
                background: "linear-gradient(135deg, #f8f9fa, #e9f1fb)" ,
                marginTop:"-40px"
            }}
        >
            <h1 
                className="mb-5 text-center" 
                style={{ 
                    fontFamily: "Times New Roman", 
                    color: "#0d1b2a", // Navy Blue
                    fontWeight: "bold",
                    marginLeft:"180px"
                }}
            >
                💬 User Feedback
            </h1>

            <div className="row g-4 justify-content-center" style={{marginLeft:"320px",marginRight:"20px"}}>
                {feedback.length > 0 ? (
                    feedback.map((f) => (
                        <div className="col-12 col-md-6 col-lg-4 d-flex" key={f._id}>
                            <div 
                                className="card shadow-lg border-0 w-100" 
                                style={{ 
                                    borderRadius: '20px',
                                    backgroundColor: "#ffffff"
                                }}
                            >
                                <div className="card-body d-flex flex-column p-4">
                                    {/* Profile initials circle */}
                                    <div className="d-flex align-items-center mb-3">
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center me-3"
                                            style={{
                                                backgroundColor: '#0d6efd20', // light navy tint
                                                color: '#0d1b2a',
                                                width: '50px',
                                                height: '50px',
                                                fontSize: '1.3rem',
                                                fontWeight: 'bold',
                                            }}
                                        >
                                            {getInitials(f.name)}
                                        </div>
                                        <div>
                                            <h5 className="card-title mb-0" style={{ fontWeight: 'bold', color: "#0d1b2a" }}>
                                                {f.name}
                                            </h5>
                                            <p className="text-muted small mb-0">{f.email}</p>
                                        </div>
                                    </div>

                                    {/* Subject */}
                                    <h6 className="card-subtitle mb-2 text-primary fw-bold">{f.subject}</h6>

                                    {/* Message */}
                                    <p className="card-text flex-grow-1 text-secondary">{f.message}</p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center">
                        <div className="alert alert-info shadow-sm w-50 mx-auto">
                            No feedback available. {error}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default FeedbackDisplay;
