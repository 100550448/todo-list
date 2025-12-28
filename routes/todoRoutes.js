import express from "express";
import Todo from "../models/Todo.js";

 const router = express.Router();

// Home - List all todos
router.get("/", async (req, res) => {
  const todos = await Todo.find().sort({ _id: -1 });
  res.render("index", { todos });
});

// Add todo
router.post("/add", async (req, res) => {
  await Todo.create({ title: req.body.title });
  res.redirect("/");
});


// Edit page
router.get("/edit/:id", async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  res.render("edit", { todo });
});

// Update todo
router.put("/edit/:id", async (req, res) => {
  await Todo.findByIdAndUpdate(req.params.id, { title: req.body.title });
  res.redirect("/");
});

// Delete todo
router.delete("/delete/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.redirect("/");
});

// Toggle completed
router.put("/toggle/:id", async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.redirect("/");
});

export default router;
