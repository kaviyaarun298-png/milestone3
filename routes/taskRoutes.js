const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require("../controllers/taskController");

router.route("/")
  .post(createTask)
  .get(getTasks);

// Keep /stats above /:id so Express does not treat "stats" as an ID.
router.get("/stats", getTaskStats);

router.route("/:id")
  .get(getTaskById)
  .patch(updateTask)
  .delete(deleteTask);

module.exports = router;
