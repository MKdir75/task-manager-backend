const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { createTask, updateTask, getTasks } = require("../controllers/taskController");
const router = express.Router();

router.post("/", protect, createTask);
router.get("/", protect, getTasks);
router.put("/:id", protect, updateTask);

module.exports = router;
