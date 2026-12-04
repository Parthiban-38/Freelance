import { Router } from "express";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const router = Router();

// Hash both sides so the comparison is constant-time and length-safe
const digest = (value) => crypto.createHash("sha256").update(String(value)).digest();
const safeEqual = (a, b) => crypto.timingSafeEqual(digest(a), digest(b));

router.post("/login", (req, res) => {
  const { email = "", password = "" } = req.body || {};
  const { ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !JWT_SECRET) {
    return res.status(500).json({ error: "Admin login is not configured in server/.env." });
  }

  const ok =
    safeEqual(String(email).trim().toLowerCase(), ADMIN_EMAIL.toLowerCase()) &&
    safeEqual(password, ADMIN_PASSWORD);
  if (!ok) return res.status(401).json({ error: "Email or password is incorrect." });

  const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
});

export default router;
