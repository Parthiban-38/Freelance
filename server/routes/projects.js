import { Router } from "express";
import Project from "../models/Project.js";
import requireAdmin from "../middleware/auth.js";

const router = Router();

// Public: list projects
router.get("/", async (_req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

// Admin: create
router.post("/", requireAdmin, async (req, res) => {
  try {
    const body = { ...req.body };
    if (typeof body.tags === "string") {
      body.tags = body.tags.split(",").map((t) => t.trim()).filter(Boolean);
    }
    const project = await Project.create(body);
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Admin: edit
router.put("/:id", requireAdmin, async (req, res) => {
  try {
    const { title, category, description, tags, liveUrl, repoUrl } = req.body || {};
    const update = { title, category, description, liveUrl, repoUrl };
    update.tags = typeof tags === "string"
      ? tags.split(",").map((t) => t.trim()).filter(Boolean)
      : tags;
    Object.keys(update).forEach((k) => update[k] === undefined && delete update[k]);

    const project = await Project.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ error: "Project not found." });
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Admin: delete
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
