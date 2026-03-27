import React, { useEffect, useState } from "react";

function SessionPage() {
  const [sessionData, setSessionData] = useState(null);

  useEffect(() => {
    // Get session data from sessionStorage
    const savedSession = JSON.parse(sessionStorage.getItem("userSession"));
    if (savedSession) {
      setSessionData(savedSession);
    }
  }, []);

  if (!sessionData) {
    return <div style={{ padding: "20px" }}>No session data found. Please log in.</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Session Data</h2>
      <p><strong>Email:</strong> {sessionData.email}</p>
      <p><strong>User Type:</strong> {sessionData.userType}</p>
    </div>
  );
}

export default SessionPage;
