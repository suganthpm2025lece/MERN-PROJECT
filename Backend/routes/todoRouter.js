const express = require("express");
const { protect } = require("../middleware/AuthMiddleware");

const {
  getTodo,
  getTodoById,
  createTodo,
  editTodo,
  deleteTodo,
} = require("../controllers/todoController");

const todoRouter = express.Router();

todoRouter.use(protect);

todoRouter.get("/", getTodo);
todoRouter.get("/:id", getTodoById);
todoRouter.post("/", createTodo);
todoRouter.put("/:id", editTodo);
todoRouter.delete("/:id", deleteTodo);

module.exports = todoRouter;