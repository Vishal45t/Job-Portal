import { useEffect, useState } from "react";
import "./App.css";
import { Link } from "react-router-dom";

function App({ data, setData }) {

  const [user, setUser] = useState(null);
  const [searchJob, setsearchJob] = useState();
  const [originalData, setOriginalData] = useState([]);

  const [apply, setApply] = useState([]);


  useEffect(() => {
    fetch("http://localhost:8080/checkAuth", {
      credentials: "include", // important for session cookies
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.loggedIn) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      });
  }, []);

  const logout = () => {
    fetch("http://localhost:8080/logout", {
      method: "POST",
      credentials: "include", // important for session cookies
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        setUser(null);
      })
      .catch((err) => console.error(err));
  };


  const fetchJobs = async () => {
    try {
      const response = await fetch("http://localhost:8080/");
      const result = await response.json();
      setData(result);
      setOriginalData(result);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    if (!searchJob || searchJob.trim() === "") {
      setData(originalData);
    } else {
      const filtered = originalData.filter((item) =>
        item.job.toLowerCase().includes(searchJob.toLowerCase())
      );
      setData(filtered);
    }
  }, [searchJob, originalData]);


  // ✅ RUN ONLY ONCE
  useEffect(() => {
    fetchJobs();
  }, []);


useEffect(() => {
  const fetchAppliedJobs = async () => {
    if (!user) return;

    try {
      const response = await fetch(
        `http://localhost:8080/appliedJob/${user._id}`,
        { credentials: "include" }
      );
      const data = await response.json();
       setApply(data);
    } catch (err) {
      console.error(err);
    }
  };

  fetchAppliedJobs();
}, [user]);



  return (
    <>
      <div className="nav">
        <nav className="navbar bg-body-tertiary">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              <img
                src="https://img.freepik.com/premium-vector/find-job-logo-template-design_20029-959.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Logo"
                width="100"
                height="100"
              />
            </a>
            <h2>Job Portal</h2>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {user && user.username == 'Admin' ?
              <Link to="/Received">Received Applications</Link>
              : ""}

            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {user && user.username !== "Admin" && <Link to="/Myapplications">My Applications</Link>}

          </div>
        </nav>
        <div className="Loginbuttons">
          <div className="login">
            {user ? "" : <button><Link to="/Register">Register</Link></button>}
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {user ? "" : <button><Link to="/Login">Login</Link></button>}
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {user ? <button onClick={logout}>Logout</button> : ""}
          </div>
        </div>
      </div>
      <hr />

      <div className="box">
        <div className="main">
          <input type="text" value={searchJob} onChange={(e) => setsearchJob(e.target.value)} className="inp" placeholder="Search jobs here..." />
          &nbsp;&nbsp;
          <button className="btn1">Search</button>
        </div>


        <div className="body">
          {data.map((item, index) => (
            <div className="form1" key={index}>
              <h3 className="text-primary">{item.job}</h3>

              <p><strong>Company:</strong>{item.company}</p>
              <p><strong>Location:</strong>{item.location}</p>
              <p><strong>Job Type:</strong> Full Time</p>

              <hr />

              <h6>Job Description</h6>
              <p>
                {item.description}
              </p>

              <h6>Skills Required</h6>
              <ul>
                <li>{item.skills}</li>
                <li>React.js</li>
                <li>REST APIs</li>
              </ul>



{/* ✅ Apply / Applied button logic */}
    {user && (
      apply.some(app => app.jobId === item._id) ? (
        <button disabled style={{ background: "gray", cursor: "not-allowed" }}>
          Applied
        </button>
      ) : (
        <Link
          to="/form"
          state={{ Role: item.job, company: item.company, jobId: item._id }}
        >
          Apply
        </Link>
      )
    )}




            </div>
          ))}


          {user && user.username === 'Admin' ? <Link to="/form2">
            <div className="form2">
              <h3>Add New Job</h3>
              <br />
              <img
                src="https://w7.pngwing.com/pngs/221/478/png-transparent-add-plus-icon.png"
                alt="not found"
                width="50"
                height="50"
              />
            </div>
          </Link>
            : ""}

        </div>
      </div>
    </>
  )
}

export default App
