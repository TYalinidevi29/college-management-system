require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// CORS: frontend URL-ku cookie anupa allow pannum
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

// Routes
app.use("/api/auth", require("./routes/auth.route"));
app.use("/api/students", require("./routes/student.route"));
app.use("/api/staff", require("./routes/staff.route"));
app.use("/api/parents", require("./routes/parents.route"));
app.use("/api/department", require("./routes/department.route"));

app.get("/", (req, res) => res.send("College API running"));

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err.message));
