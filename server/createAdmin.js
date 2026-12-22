// Admin account create panna: node createAdmin.js "Admin Name" admin@mail.com Password123
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./schemas/User");

(async () => {
  const [name, email, password] = process.argv.slice(2);
  if (!name || !email || !password) {
    console.log('Usage: node createAdmin.js "Name" email password');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  const hashed = await bcrypt.hash(password, 10);
  await User.findOneAndUpdate(
    { email: email.toLowerCase() },
    { name, email: email.toLowerCase(), password: hashed, role: "admin" },
    { upsert: true, new: true }
  );
  console.log("Admin ready:", email);
  process.exit(0);
})();
