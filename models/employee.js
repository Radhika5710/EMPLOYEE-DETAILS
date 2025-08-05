const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  ID:Number,
  name: String,
  email:String,
  phone: Number,
  gender: String,
  location: String
});

module.exports = mongoose.model('employee', employeeSchema);