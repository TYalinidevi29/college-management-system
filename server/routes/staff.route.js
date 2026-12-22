const express = require("express");
const router = express.Router();
const c = require("../controllers/staff.controller");

router.post("/", c.createStaff);
router.get("/", c.getStaff);
router.get("/:id", c.getStaffById);
router.put("/:id", c.updateStaff);
router.delete("/:id", c.deleteStaff);

module.exports = router;
