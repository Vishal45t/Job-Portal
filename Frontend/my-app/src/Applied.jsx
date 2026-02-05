import { useEffect, useState } from "react";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [user, setUser] = useState(null);

  const fetchApplications = async () => {
    try {
      const res = await fetch("http://localhost:8080/myApplications", {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();
      setApplications(data);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  useEffect(() => {
    fetch("http://localhost:8080/checkAuth", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data.loggedIn ? data.user : null);
      });
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>My Applications</h2>

      {applications.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        applications.map((app, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 5px 0" }}>{app.company}</h3>
              <p style={{ margin: "0", color: "#555" }}>{app.Role}</p>
            </div>
            <div style={{ textAlign: "right", color: "#888", fontSize: "14px" }}>
              {new Date(app.date).toLocaleDateString()}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;
