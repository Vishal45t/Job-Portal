const express = require('express');
const mongoose = require('mongoose');
const app = express();
const user = require('./schema');
const newjob = require('./schema2');
const cors = require('cors');
const userLogin = require('./LoginSchema');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const Short = require('./schema3');

// -------------------- MIDDLEWARE ORDER --------------------

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));




app.use(express.json());

app.use(session({
  secret: 'mysecret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    sameSite: "lax"   // ✅ CHANGE THIS
  }
}));



app.use(passport.initialize());
app.use(passport.session());

// -------------------- PASSPORT CONFIG --------------------

passport.use(new LocalStrategy(userLogin.authenticate()));
passport.serializeUser(userLogin.serializeUser());
passport.deserializeUser(userLogin.deserializeUser());

// -------------------- AUTH MIDDLEWARE --------------------

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  return res.status(401).json({ message: "Not logged in" });
}

// -------------------- ROUTES --------------------

app.post('/registerUser', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = new userLogin({ username, email });
    const registeredUser = await userLogin.register(newUser, password);
    res.status(201).json(registeredUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/login', passport.authenticate('local'), (req, res) => {
  res.status(200).json({
    message: "Login successful",
    user: req.user
  });
});

app.get('/checkAuth', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({ loggedIn: true, user: req.user });
  } else {
    res.json({ loggedIn: false });
  }
});

app.post("/logout", (req, res) => {
  req.logout(() => {
    res.json({ message: "Logged out successfully" });
  });
});

// -------------------- APPLY JOB (FIXED OWNER) --------------------

app.post("/", isLoggedIn, async (req, res) => {
  try {
    const { name, email, phone, file, linkedin, github, salary, date, company, Role, jobId } = req.body;

    const newUser = new user({
      name,
      email,
      phone,
      file,
      linkedin,
      github,
      salary,
      date,
      company,
      Role,
      owner: req.user._id  , // ✅ FIXED
      jobId: jobId
    });

    await newUser.save();

    res.status(201).json({
      message: "Applied successfully!",
      data: newUser
    });

  } catch (error) {
    res.status(500).json({
      message: "Error saving user",
      error: error.message
    });
  }
});

// -------------------- ADD JOB --------------------

app.post("/newJob", async (req, res) => {
  const { company, location, job, description, skills } = req.body;
  const newJob = new newjob({ company, location, job, description, skills });
  await newJob.save();
  res.status(201).json({ message: "Data saved successfully!" });
});

// -------------------- GET ALL APPLICATIONS --------------------

app.get("/Recieved", async (req, res) => {
  try {
    const Recieved = await user.find();
    res.status(200).json(Recieved);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});

// -------------------- GET ALL JOBS --------------------

app.get("/", async (req, res) => {
  try {
    const jobs = await newjob.find();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});


//--------------My Applications -----------------------

app.get("/myApplications", isLoggedIn, async (req, res) => {
  try {
    const apps = await user.find({ owner: req.user._id });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Error fetching applications" });
  }
});




//---------------Get shortlisted-----------------------


app.post("/short", isLoggedIn, async (req, res) => {
  try {
    const { _id, name, email, phone, file, linkedin, github, salary, date, company, Role, jobId } = req.body;

    const newUser = new Short({
      originalId: _id,
      name,
      email,
      phone,
      file,
      linkedin,
      github,
      salary,
      date,
      company,
      Role,
      jobId
    });

    await newUser.save();

    res.status(201).json({
      message: "Shortlisted successfully!",
      data: newUser
    });

  } catch (error) {
    res.status(500).json({
      message: "Error saving shortlist",
      error: error.message
    });
  }
});


app.get("/short", async (req, res) => {
  try {
    const shortListed = await Short.find();
    res.status(200).json(shortListed);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});


//-----------------------Rejected Appl-----------------

app.post("/reject", async (req,res) => {
  const { id } = req.body;
  const rejectAppl = await user.findByIdAndDelete(id);
  res.send("Data got to be deleted");
});




//--------------------- Apply Button ------------------

app.get("/appliedJob/:id", isLoggedIn, async (req, res) => {
  const { id } = req.params;
  const applied = await user.find({ owner : id});

  res.json(applied);
})

// -------------------- TEST ROUTE --------------------

app.get("/test", (req, res) => {
  res.json({
    user: req.user,
    isAuth: req.isAuthenticated()
  });
});

// -------------------- DB --------------------

mongoose.connect('mongodb://localhost:27017/job')
.then(() => console.log("Database connected successfully!"))
.catch((e) => console.log("DB Error", e));

// -------------------- SERVER --------------------

app.listen(8080, () => console.log("Server running on port 8080"));
