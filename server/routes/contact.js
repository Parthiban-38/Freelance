import { Router } from "express";
import rateLimit from "express-rate-limit";
import Inquiry from "../models/Inquiry.js";
import requireAdmin from "../middleware/auth.js";

const router = Router();

const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages from this connection. Try again in a few minutes." },
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Public: send an inquiry
router.post("/", submitLimiter, async (req, res) => {
  try {
    const { name, email, service, budget, message } = req.body || {};
    if (!name?.trim() || !message?.trim()) {
      return res.status(400).json({ error: "Name and message are required." });
    }
    if (!emailPattern.test(email || "")) {
      return res.status(400).json({ error: "Enter a valid email address." });
    }
    const inquiry = await Inquiry.create({ name, email, service, budget, message });
    res.status(201).json({ message: "Message received. I'll reply within one business day.", id: inquiry._id });
  } catch (err) {
    const status = err.name === "ValidationError" ? 400 : 500;
    res.status(status).json({ error: status === 400 ? err.message : "Could not save your message. Try again." });
  }
});

// Admin: list inquiries
router.get("/", requireAdmin, async (_req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json(inquiries);
});

// Admin: update status
router.patch("/:id", requireAdmin, async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!inquiry) return res.status(404).json({ error: "Inquiry not found." });
    res.json(inquiry);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Admin: delete
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
