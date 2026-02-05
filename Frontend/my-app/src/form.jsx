import { useState } from "react";
import { Link, useLocation } from "react-router-dom"; //
import "./Form.css";

function Form() {
  const[data, setData] = useState([])
  const [resp, setResp] = useState()

  const { state } = useLocation();        // State and useLocation

  const formData = (e) =>{
    e.preventDefault();
    const newData = {name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      file: e.target.resume.value,
      linkedin: e.target.linkedin.value,
      github: e.target.portfolio.value,
      salary: e.target.salary.value,
      date: e.target.joiningDate.value,
      company: state.company,
      Role: state.Role,
      jobId: state.jobId
    };
    setData((prev) => [...prev, newData]);
    Api(newData);
  }

const Api = async (newData) => {
  const response = await fetch("http://localhost:8080/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    credentials: "include",   // 🔥 THIS IS REQUIRED
    body: JSON.stringify(newData)
  });

  const resp = await response.json();
  setResp(resp.message);
};


  return (
    <div className="form-container">
      <h2>Apply</h2>

      <form className="job-form" onSubmit={formData}>
        <h3>Applying for <strong>{state.company}</strong></h3>
        <h4>Role : {state.Role}</h4>
        <input type="text" name="name" placeholder="Full Name" required />
        <input type="email" name="email" placeholder="Email Address" required />
        <input type="tel" name="phone" placeholder="Phone Number" required />
        <input type="file" name="resume" required />
        <input type="text" name="linkedin" placeholder="LinkedIn Profile" />
        <input type="text" name="portfolio" placeholder="Portfolio / GitHub URL" />
        <textarea name="coverLetter" placeholder="Cover Letter" rows="4" />
        <input type="number" name="salary" placeholder="Expected Salary" />
        <input type="date" name="joiningDate" />
        <button type="submit" className="btns">Submit Application</button>
      </form>
      <br></br>
      {resp && <center><h6>{resp}</h6></center>}
      <Link to="/" className="back-link">Back to Jobs</Link>
    </div>
  );
}

export default Form;
