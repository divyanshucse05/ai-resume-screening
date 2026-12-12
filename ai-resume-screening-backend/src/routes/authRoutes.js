import { Router } from "express";
import { User } from "../models/User.js";
import { hashPassword, verifyPassword, signToken, requireAuth } from "../utils/auth.js";

const router = Router();

export async function ensureDefaultAdmin() {
  const email = (process.env.ADMIN_EMAIL || "admin@talentpulse.ai").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "Admin@123";

  const existing = await User.findOne({ email });
  if (!existing) {
    await User.create({
      name: "HR Admin",
      email,
      passwordHash: hashPassword(password),
      role: "admin",
    });
    console.log(`Seeded default admin account: ${email}`);
  }
}

function sanitizeUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

// Register a new candidate account
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters." });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      role: "candidate",
    });

    const token = signToken(user);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
});

// Login for either candidate or admin (role-checked when role is provided)
router.post("/login", async (req, res, next) => {
  try {
    await ensureDefaultAdmin();

    const { email, password, role } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    if (role && user.role !== role) {
      return res.status(403).json({
        error: `This account is registered as "${user.role}". Please use the ${user.role} login portal.`,
      });
    }

    const token = signToken(user);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
});

// Return current authenticated user profile
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash");
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }
    res.json({ user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
});

export default router;
