import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";
import { pool } from "../config/db.js";
import { signToken } from "../utils/jwt.js";

const sanitize = (u) => ({
  id: u.id, name: u.name, email: u.email, phone: u.phone, role: u.role, avatar_url: u.avatar_url,
});

export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

  const { name, email, password, phone } = req.body;
  const [exists] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
  if (exists.length) return res.status(409).json({ message: "Email already registered" });

  const hash = await bcrypt.hash(password, 10);
  const [r] = await pool.query(
    "INSERT INTO users (name,email,password_hash,phone) VALUES (?,?,?,?)",
    [name, email, hash, phone || null]
  );
  const [rows] = await pool.query("SELECT * FROM users WHERE id=?", [r.insertId]);
  const user = rows[0];
  res.status(201).json({ token: signToken(user), user: sanitize(user) });
}

export async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

  const { email, password } = req.body;
  const [rows] = await pool.query("SELECT * FROM users WHERE email=?", [email]);
  if (!rows.length) return res.status(401).json({ message: "Invalid credentials" });

  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ token: signToken(user), user: sanitize(user) });
}

export async function me(req, res) {
  const [rows] = await pool.query("SELECT * FROM users WHERE id=?", [req.user.id]);
  if (!rows.length) return res.status(404).json({ message: "User not found" });
  res.json({ user: sanitize(rows[0]) });
}

export async function updateProfile(req, res) {
  const { name, phone } = req.body;
  await pool.query(
    "UPDATE users SET name=COALESCE(?,name), phone=COALESCE(?,phone) WHERE id=?",
    [name || null, phone || null, req.user.id]
  );
  const [rows] = await pool.query("SELECT * FROM users WHERE id=?", [req.user.id]);
  res.json({ user: sanitize(rows[0]) });
}
