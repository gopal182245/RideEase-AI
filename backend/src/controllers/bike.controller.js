import { pool } from "../config/db.js";

export async function listBikes(req, res) {
  const { search, type, category, location, sort, available } = req.query;
  const where = [];
  const params = [];

  if (search) {
    where.push("(name LIKE ? OR brand LIKE ? OR description LIKE ?)");
    const q = `%${search}%`;
    params.push(q, q, q);
  }
  if (type) { where.push("type = ?"); params.push(type); }
  if (category) { where.push("category = ?"); params.push(category); }
  if (location) { where.push("location = ?"); params.push(location); }
  if (available === "1") where.push("is_available = 1");

  let orderBy = "created_at DESC";
  if (sort === "price_asc") orderBy = "price_per_hour ASC";
  if (sort === "price_desc") orderBy = "price_per_hour DESC";
  if (sort === "rating") orderBy = "rating DESC";

  const sql = `SELECT * FROM bikes ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY ${orderBy}`;
  const [rows] = await pool.query(sql, params);
  res.json({ bikes: rows });
}

export async function getBike(req, res) {
  const [rows] = await pool.query("SELECT * FROM bikes WHERE id=?", [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: "Bike not found" });
  res.json({ bike: rows[0] });
}

export async function createBike(req, res) {
  const {
    name, brand, type = "bike", category = "city",
    price_per_hour, price_per_day, description,
    rating = 4.5, location = "Bengaluru", image_url,
  } = req.body;

  let img = image_url || null;
  if (req.file) img = `/uploads/${req.file.filename}`;

  const [r] = await pool.query(
    `INSERT INTO bikes (name,brand,type,category,price_per_hour,price_per_day,description,image_url,rating,location)
     VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [name, brand, type, category, price_per_hour, price_per_day, description || null, img, rating, location]
  );
  const [rows] = await pool.query("SELECT * FROM bikes WHERE id=?", [r.insertId]);
  res.status(201).json({ bike: rows[0] });
}

export async function updateBike(req, res) {
  const fields = ["name","brand","type","category","price_per_hour","price_per_day",
                  "description","rating","location","is_available","image_url"];
  const sets = [];
  const params = [];
  for (const f of fields) {
    if (req.body[f] !== undefined) { sets.push(`${f}=?`); params.push(req.body[f]); }
  }
  if (req.file) { sets.push("image_url=?"); params.push(`/uploads/${req.file.filename}`); }
  if (!sets.length) return res.status(400).json({ message: "No updatable fields provided" });

  params.push(req.params.id);
  await pool.query(`UPDATE bikes SET ${sets.join(", ")} WHERE id=?`, params);
  const [rows] = await pool.query("SELECT * FROM bikes WHERE id=?", [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: "Bike not found" });
  res.json({ bike: rows[0] });
}

export async function deleteBike(req, res) {
  const [r] = await pool.query("DELETE FROM bikes WHERE id=?", [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ message: "Bike not found" });
  res.json({ message: "Bike deleted" });
}
