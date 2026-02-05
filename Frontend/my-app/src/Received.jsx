import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Recieved.css'

function Received() {
  const [appl, setAppl] = useState([]);

  const Receive = async () => {
    try {
      const response = await fetch("http://localhost:8080/Recieved");
      const result = await response.json();
      setAppl(result);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  useEffect(() => {
    Receive();
  }, []);

  return (
    <>
      <div className="main">
        <h2>Received Applications</h2>
      </div>

      <div className="appl">
        {appl.map((item, index) => (
            <div className="appl2" key={index}>
          <h5><strong>Company: </strong>{item.company}</h5>
          <p><strong>Role: </strong>{item.Role}</p>
          <hr></hr>
          <h4><strong>Username: </strong> {item.name}</h4>
          <h5><strong>Email: </strong>{item.email}</h5>
          <h5><strong>Phone: </strong>{item.phone}</h5>
          <h5><strong>Resume: </strong>{item.file}</h5>
          <h5><strong>Linkedin: </strong>{item.linkedin}</h5>
          <h5><strong>Github: </strong>{item.github}</h5>
          <h5><strong>Expected </strong>Salary: {item.salary}</h5>
          <h5><strong>Date of Joining: </strong>{item.date}</h5>
          <h5><strong>Ower id: </strong>{item.owner}</h5>
         </div>

        ))}
      </div>

      <center>
        <Link to="/">Back to Home</Link>
      </center>
    </>
  );
}

export default Received;
