import { Router } from "express";
import mongoose from "mongoose";
import Project from "../models/Project.js";
import Task from "../models/Task.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

// GET all projects for the logged-in user, with task counts
router.get("/", async (req, res) => {
  const projects = await Project.find({ owner: req.userId }).sort({ createdAt: -1 });
  const counts = await Task.aggregate([
    { $match: { owner: new mongoose.Types.ObjectId(req.userId) } },
    { $group: { _id: "$project", total: { $sum: 1 }, done: { $sum: { $cond: [{ $eq: ["$status", "done"] }, 1, 0] } } } },
  ]);
  const countMap = Object.fromEntries(counts.map((c) => [c._id.toString(), c]));

  res.json(
    projects.map((p) => ({
      ...p.toObject(),
      taskCount: countMap[p._id.toString()]?.total || 0,
      doneCount: countMap[p._id.toString()]?.done || 0,
    }))
  );
});

router.post("/", async (req, res) => {
  const { name, description, color } = req.body;
  if (!name) return res.status(400).json({ message: "Project name is required" });

  const project = await Project.create({ name, description, color, owner: req.userId });
  res.status(201).json(project);
});

router.get("/:id", async (req, res) => {
  const project = await Project.findOne({ _id: req.params.id, owner: req.userId });
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
});

router.put("/:id", async (req, res) => {
  const { name, description, color } = req.body;
  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    { name, description, color },
    { new: true, runValidators: true }
  );
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
});

router.delete("/:id", async (req, res) => {
  const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!project) return res.status(404).json({ message: "Project not found" });
  await Task.deleteMany({ project: req.params.id });
  res.json({ message: "Project deleted" });
});

export default router;
