const express = require("express");
const router = express.Router();
const c = require("../controllers/department.controller");

router.post("/", c.createDepartment);
router.get("/", c.getDepartments);
router.get("/:id", c.getDepartmentById);
router.put("/:id", c.updateDepartment);
router.delete("/:id", c.deleteDepartment);

module.exports = router;
