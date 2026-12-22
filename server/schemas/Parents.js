const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String },
    email: { type: String },
    occupation: { type: String },
    address: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Parents", schema);
