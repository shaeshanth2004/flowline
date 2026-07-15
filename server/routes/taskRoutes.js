import { Router } from "express";
import Task from "../models/Task.js";
import Project from "../models/Project.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

// GET all tasks for a given project (?project=<id>)
router.get("/", async (req, res) => {
  const { project } = req.query;
  if (!project) return res.status(400).json({ message: "project query param is required" });

  const owned = await Project.findOne({ _id: project, owner: req.userId });
  if (!owned) return res.status(404).json({ message: "Project not found" });

  const tasks = await Task.find({ project, owner: req.userId }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const { title, description, status, priority, dueDate, project } = req.body;
  if (!title || !project) {
    return res.status(400).json({ message: "Title and project are required" });
  }

  const owned = await Project.findOne({ _id: project, owner: req.userId });
  if (!owned) return res.status(404).json({ message: "Project not found" });

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate,
    project,
    owner: req.userId,
  });
  res.status(201).json(task);
});

router.put("/:id", async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    { title, description, status, priority, dueDate },
    { new: true, runValidators: true }
  );
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
});

export default router;
