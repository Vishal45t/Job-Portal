const mongoose = require('mongoose')
const Schema = mongoose.Schema

const jobSchema = new Schema({
    company:{
        type: String,
    },
    location:{
        type: String
    },
    job:{
        type: String
    },
    description:{
        type: String
    },
    skills:{
        type: String
    }
})

module.exports = mongoose.model("newjob", jobSchema);
