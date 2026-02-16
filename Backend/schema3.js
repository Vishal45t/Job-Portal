const mongoose = require("mongoose");

const ShortListSchema = new mongoose.Schema({
  originalId:{
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: Number
  },
  file: {
    type: String
  },
  linkedin: {
    type: String
  },
  github: {
    type: String
  },
  salary: {
    type: Number
  },
  date: {
    type: Date,
    default: Date.now
  },
  company:{
     type: String
  },
  Role:{
    type: String
  },
  jobId: {
    type: String
  }
});

module.exports = mongoose.model("Short", ShortListSchema);
