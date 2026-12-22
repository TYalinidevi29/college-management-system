const jwt = require("jsonwebtoken");
const Staff = require("../schemas/Staff");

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

exports.createStaff = async (req, res) => {
  if (!checkAccess(req, res, "create")) return;
  try {
    const doc = await Staff.create(req.body);
    res.status(201).json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.getStaff = async (req, res) => {
  if (!checkAccess(req, res, "read")) return;
  try {
    const docs = await Staff.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    handleError(res, err);
  }
};

exports.getStaffById = async (req, res) => {
  if (!checkAccess(req, res, "read")) return;
  try {
    const doc = await Staff.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Staff not found" });
    res.json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.updateStaff = async (req, res) => {
  if (!checkAccess(req, res, "update")) return;
  try {
    const doc = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doc) return res.status(404).json({ message: "Staff not found" });
    res.json(doc);
  } catch (err) {
    handleError(res, err);
  }
};

exports.deleteStaff = async (req, res) => {
  if (!checkAccess(req, res, "delete")) return;
  try {
    const doc = await Staff.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: "Staff not found" });
    res.json({ message: "Staff deleted" });
  } catch (err) {
    handleError(res, err);
  }
};
