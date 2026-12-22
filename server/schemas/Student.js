const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    email: { type: String },
    phone: { type: String },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    year: { type: Number },
    dob: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", schema);
