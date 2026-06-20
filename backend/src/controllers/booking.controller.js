import { pool } from "../config/db.js";

function calcCost(bike, startDate, endDate) {
  const ms = new Date(endDate) - new Date(startDate);
  if (ms <= 0) return { hours: 0, total: 0 };
  const hours = Math.max(1, Math.ceil(ms / 3600000));
  const days = Math.floor(hours / 24);
  const rem  = hours - days * 24;
  const total = days * Number(bike.price_per_day) + rem * Number(bike.price_per_hour);
  return { hours, total: Math.round(total * 100) / 100 };
}

export async function createBooking(req, res) {
  const { bike_id, start_date, end_date } = req.body;
  if (!bike_id || !start_date || !end_date)
    return res.status(400).json({ message: "bike_id, start_date, end_date required" });

  const [bikes] = await pool.query("SELECT * FROM bikes WHERE id=?", [bike_id]);
  if (!bikes.length) return res.status(404).json({ message: "Bike not found" });
  const bike = bikes[0];
  if (!bike.is_available) return res.status(409).json({ message: "Bike is not available" });

  const { hours, total } = calcCost(bike, start_date, end_date);
  if (total <= 0) return res.status(400).json({ message: "Invalid date range" });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [b] = await conn.query(
      `INSERT INTO bookings (user_id,bike_id,start_date,end_date,hours,total_cost,status)
       VALUES (?,?,?,?,?,?, 'active')`,
      [req.user.id, bike.id, start_date, end_date, hours, total]
    );
    await conn.query(
      `INSERT INTO payments (booking_id,user_id,amount,method,status,txn_ref)
       VALUES (?,?,?,?, 'paid', ?)`,
      [b.insertId, req.user.id, total, "mock_card", "TXN" + Date.now()]
    );
    await conn.query("UPDATE bikes SET is_available=0 WHERE id=?", [bike.id]);
    await conn.commit();

    const [rows] = await pool.query(
      `SELECT b.*, bk.name AS bike_name, bk.image_url AS bike_image, bk.brand AS bike_brand
       FROM bookings b JOIN bikes bk ON bk.id=b.bike_id WHERE b.id=?`,
      [b.insertId]
    );
    res.status(201).json({ booking: rows[0] });
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}

export async function myBookings(req, res) {
  const [rows] = await pool.query(
    `SELECT b.*, bk.name AS bike_name, bk.image_url AS bike_image, bk.brand AS bike_brand,
            bk.location AS bike_location
     FROM bookings b JOIN bikes bk ON bk.id=b.bike_id
     WHERE b.user_id=? ORDER BY b.created_at DESC`,
    [req.user.id]
  );
  res.json({ bookings: rows });
}

export async function cancelBooking(req, res) {
  const [rows] = await pool.query(
    "SELECT * FROM bookings WHERE id=? AND user_id=?",
    [req.params.id, req.user.id]
  );
  if (!rows.length) return res.status(404).json({ message: "Booking not found" });
  const bk = rows[0];
  if (bk.status !== "active") return res.status(400).json({ message: "Cannot cancel" });

  await pool.query("UPDATE bookings SET status='cancelled' WHERE id=?", [bk.id]);
  await pool.query("UPDATE bikes SET is_available=1 WHERE id=?", [bk.bike_id]);
  res.json({ message: "Booking cancelled" });
}

export async function listAllBookings(_req, res) {
  const [rows] = await pool.query(
    `SELECT b.*, u.name AS user_name, u.email AS user_email,
            bk.name AS bike_name, bk.image_url AS bike_image
     FROM bookings b
     JOIN users u  ON u.id=b.user_id
     JOIN bikes bk ON bk.id=b.bike_id
     ORDER BY b.created_at DESC`
  );
  res.json({ bookings: rows });
}
