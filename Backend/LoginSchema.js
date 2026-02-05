const mongoose = require('mongoose');

let passportLocalMongoose = require('passport-local-mongoose');

// 🔥 FIX for Node 22 default export issue
if (passportLocalMongoose.default) {
  passportLocalMongoose = passportLocalMongoose.default;
}

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true   
  }
});

userSchema.plugin(passportLocalMongoose);

const userLogin = mongoose.model('userLogin', userSchema);

module.exports = userLogin;
