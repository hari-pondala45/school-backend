const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  admissionNumber: { type: String },
  rollNumber: { type: String },
  class: { type: String },
  section: { type: String },
  fatherName: { type: String },
  motherName: { type: String },
  phone: { type: String },
  address: { type: String },
  busNumber: { type: String },
  cctvAccess: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
