const express = require("express");
const router = express.Router();
const c = require("../controllers/parents.controller");

router.post("/", c.createParents);
router.get("/", c.getAllParents);
router.get("/:id", c.getParentsById);
router.put("/:id", c.updateParents);
router.delete("/:id", c.deleteParents);

module.exports = router;
