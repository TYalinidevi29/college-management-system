const jwt = require("jsonwebtoken");
const Student = require("../schemas/Student");

// Yaar enna pannalam nu inga define panrom
const PERMISSIONS = {
  admin: ["read", "create", "update", "delete"],
  staff: ["read", "create", "update"],
};

// JWT verify + role check (separate middleware illa, mentor sonna maari controller-kulla)
function checkAccess(req, res, action) {
  const token = req.cookies.token;
  if (!token) {
    res.status(401).json({ message: "Please login first" });
    return false;
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const allowed = PERMISSIONS[decoded.role] || [];
    if (!allowed.includes(action)) {
      res.status(403).json({ message: "You do not have permission to " + action });
      return false;
    }
    return true;
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
    return false;
  }
}

function handleError(res, err) {
  if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
  if (err.name === "CastError") return res.status(400).json({ message: "Invalid ID" });
  if (err.code === 11000) return res.status(409).json({ message: "Duplicate value: " + JSON.stringify(err.keyValue) });
  return res.status(500).json({ message: err.message });
}

exports.createStudent = async (req, res) => {
  if (!checkAccess(req, res, "create")) return;
  try {
    const doc = await Student.create(req.body);
    res.status(201).json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.getStudents = async (req, res) => {
  if (!checkAccess(req, res, "read")) return;
  try {
    const docs = await Student.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    handleError(res, err);
  }
};

exports.getStudentById = async (req, res) => {
  if (!checkAccess(req, res, "read")) return;
  try {
    const doc = await Student.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Student not found" });
    res.json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.updateStudent = async (req, res) => {
  if (!checkAccess(req, res, "update")) return;
  try {
    const doc = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doc) return res.status(404).json({ message: "Student not found" });
    res.json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.deleteStudent = async (req, res) => {
  if (!checkAccess(req, res, "delete")) return;
  try {
    const doc = await Student.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch (err) {
    handleError(res, err);
  }
};
