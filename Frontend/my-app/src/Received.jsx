import { useState, useEffect } from "react";
import "./Recieved.css";

function Received() {
  const [appl, setAppl] = useState([]);        // Received applications
  const [shortAppl, setShortAppl] = useState([]); // Shortlisted applications

  // -----------------------------
  // Fetch Received Applications
  // -----------------------------
  const fetchReceived = async () => {
    try {
      const response = await fetch("http://localhost:8080/Recieved", {
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error("Unauthorized or error fetching received data");
      }

      const result = await response.json();
      setAppl(result);
    } catch (error) {
      console.error("Error fetching received applications:", error);
    }
  };

  // -----------------------------
  // Fetch Shortlisted Applications
  // -----------------------------
  const fetchShortlisted = async () => {
    try {
      const response = await fetch("http://localhost:8080/short", {
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error("Unauthorized or error fetching shortlist");
      }

      const result = await response.json();
      setShortAppl(result);   // ✅ Directly set (no nested array)
    } catch (error) {
      console.error("Error fetching shortlisted applications:", error);
    }
  };

  // -----------------------------
  // Accept Application
  // -----------------------------
  const handleAccept = async (item) => {
    try {
      const response = await fetch("http://localhost:8080/short", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(item)
      });

      if (!response.ok) {
        throw new Error("Failed to shortlist");  
      }

      // Refresh shortlisted from DB
      fetchShortlisted();

    } catch (error) {
      console.error("Error shortlisting:", error);
    }
  };

  // -----------------------------
  // Reject Application
  // -----------------------------
  const handleReject = async (id) => {
    try {
      const response = await fetch("http://localhost:8080/reject", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ id })
      });

      if (!response.ok) {
        throw new Error("Failed to Rejecting");  
      }

      // Refresh shortlisted from DB
      fetchShortlisted();
      fetchReceived();

    } catch (error) {
      console.error("Error Rejecting:", error);
    }
  };

  // -----------------------------
  // Run once on component load
  // -----------------------------
  useEffect(() => {
    fetchReceived();
    fetchShortlisted();
  }, []);

  return (
    <>
      <div className="main">
        <h2>Received Applications</h2>
      </div>

      <div className="appl">
        {appl.length === 0 && <p>No applications received.</p>}

        {appl.map((item) => (
          <div className="appl2" key={item._id}>
            <h5><strong>Company: </strong>{item.company}</h5>
            <p><strong>Role: </strong>{item.Role}</p>
            <hr />

            <h4><strong>Username: </strong>{item.name}</h4>
            <h5><strong>Email: </strong>{item.email}</h5>
            <h5><strong>Phone: </strong>{item.phone}</h5>
            <h5><strong>Resume: </strong>{item.file}</h5>
            <h5><strong>LinkedIn: </strong>{item.linkedin}</h5>
            <h5><strong>GitHub: </strong>{item.github}</h5>
            <h5><strong>Expected Salary: </strong>{item.salary}</h5>
            <h5><strong>Date of Joining: </strong>{item.date}</h5>

            {shortAppl.some(ele => ele.originalId === item._id) ? (
              <button
                disabled
                style={{
                  backgroundColor: "grey",
                  color: "white",
                  cursor: "not-allowed"
                }}
              >
                Shortlisted
              </button>
            ) : (
              <button onClick={() => handleAccept(item)}>
                Accept
              </button>
            )}

            &nbsp;&nbsp;

            <button onClick={() => handleReject(item._id)}>
              Reject
            </button>
          </div>
        ))}
      </div>

      <div className="main">
        <h2>Shortlisted Applications</h2>
      </div>

      <div className="appl">
        {shortAppl.length === 0 && <p>No applications shortlisted yet.</p>}

        {shortAppl.map((item) => (
          <div
            className="appl2"
            key={item._id}
            style={{ border: "1px solid green" }}
          >
            <h5><strong>Company: </strong>{item.company}</h5>
            <p><strong>Role: </strong>{item.Role}</p>
            <hr />

            <h4><strong>Username: </strong>{item.name}</h4>
            <h5><strong>Email: </strong>{item.email}</h5>
            <h5><strong>Phone: </strong>{item.phone}</h5>
            <h5><strong>Resume: </strong>{item.file}</h5>
            <h5><strong>LinkedIn: </strong>{item.linkedin}</h5>
            <h5><strong>GitHub: </strong>{item.github}</h5>
            <h5><strong>Expected Salary: </strong>{item.salary}</h5>
            <h5><strong>Date of Joining: </strong>{item.date}</h5>
          </div>
        ))}
      </div>
    </>
  );
}

export default Received;
