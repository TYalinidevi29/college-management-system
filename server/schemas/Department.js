const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: { type: String },
    hod: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Department", schema);
