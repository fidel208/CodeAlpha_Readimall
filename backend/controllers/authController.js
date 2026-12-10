import bcrypt from "bcryptjs";
import passport from "passport";
import { validationResult } from "express-validator";
import { prisma } from "../lib/prisma.js";
import { sanitizeUser } from "../middleware/auth.js";

export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { name, email, password } = req.body;
  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res
        .status(409)
        .json({ error: "An account with this email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { name: name.trim(), email, passwordHash },
    });

    req.login(user, (err) => {
      if (err) {
        return res
          .status(500)
          .json({ error: "Account created but login failed" });
      }
      return res.status(201).json({ user: sanitizeUser(user) });
    });
  } catch (err) {
    return res.status(500).json({ error: "Registration failed" });
  }
}

export function login(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res
        .status(401)
        .json({ error: info?.message || "Invalid email or password" });
    }
    req.login(user, (loginErr) => {
      if (loginErr) return next(loginErr);
      return res.json({ user: sanitizeUser(user) });
    });
  })(req, res, next);
}

export function logout(req, res) {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ error: "Logout failed" });
    }
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ ok: true });
    });
  });
}

export function getMe(req, res) {
  if (!req.user) {
    return res.json({ user: null });
  }
  return res.json({ user: sanitizeUser(req.user) });
}

export async function updateProfile(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  try {
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { name: req.body.name.trim() },
    });
    return res.json({ user: sanitizeUser(updated) });
  } catch (err) {
    return res.status(500).json({ error: "Could not update profile" });
  }
}

export function adminLogin(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res
        .status(401)
        .json({ error: info?.message || "Invalid email or password" });
    }
    if (user.role !== "admin") {
      return res
        .status(403)
        .json({ error: "This account does not have administrator access" });
    }

    req.login(user, (loginErr) => {
      if (loginErr) return next(loginErr);
      return res.json({ user: sanitizeUser(user) });
    });
  })(req, res, next);
}
