import { useState } from 'react';
import './form2.css'
import { Link } from 'react-router-dom'

function Form2({ data, setData }) {   // ✅ FIX: proper props destructuring


  const formData = (e) => {
    e.preventDefault();

    const newData = {
      company: e.target.Company.value,
      location: e.target.location.value,
      job: e.target.jobtype.value,
      description: e.target.description.value,
      skills: e.target.skills.value
    };

    console.log(newData);
    setData((prev) => [...prev, newData]);
    Api(newData);
  };

  const Api = async (newData) => {
  const response = await fetch("http://localhost:8080/newJob", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    credentials: "include",
    body: JSON.stringify(newData)
  });

};

  return (
    <>
      <div className="main">
        <form onSubmit={formData}>
          <input type="text" name="Company" placeholder="Enter company name" />
          <br />
          <input type="text" name="location" placeholder="Enter Location" />
          <br />
          <input type="text" name="jobtype" placeholder="Enter Job type" />
          <br />
          <textarea name="description" placeholder="Enter Job description"></textarea>
          <br />
          <input type="text" name="skills" placeholder="Enter skills required" />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
     <br></br>

      <div className="link">
        <Link to="/">Back to Home</Link>
      </div>
    </>
  )
}

export default Form2
