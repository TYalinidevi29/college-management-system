const jwt = require("jsonwebtoken");
const Department = require("../schemas/Department");

// Yaar enna pannalam nu inga define panrom
const PERMISSIONS = {
  admin: ["read", "create", "update", "delete"],
  staff: ["read"],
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

exports.createDepartment = async (req, res) => {
  if (!checkAccess(req, res, "create")) return;
  try {
    const doc = await Department.create(req.body);
    res.status(201).json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.getDepartments = async (req, res) => {
  if (!checkAccess(req, res, "read")) return;
  try {
    const docs = await Department.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    handleError(res, err);
  }
};

exports.getDepartmentById = async (req, res) => {
  if (!checkAccess(req, res, "read")) return;
  try {
    const doc = await Department.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Department not found" });
    res.json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.updateDepartment = async (req, res) => {
  if (!checkAccess(req, res, "update")) return;
  try {
    const doc = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doc) return res.status(404).json({ message: "Department not found" });
    res.json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.deleteDepartment = async (req, res) => {
  if (!checkAccess(req, res, "delete")) return;
  try {
    const doc = await Department.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: "Department not found" });
    res.json({ message: "Department deleted" });
  } catch (err) {
    handleError(res, err);
  }
};
