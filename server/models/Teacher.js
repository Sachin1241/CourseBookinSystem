const mongoose = require('mongoose');

const TeacherSchema = new mongoose.Schema({
  name: {
    type: String
  },
  email: {
    type: String
  },
  password: {
    type: String
  }
});

const TeacherModel = mongoose.models.contact || mongoose.model('contact', TeacherSchema);
module.exports = TeacherModel;
