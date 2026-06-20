import { pool } from "../config/db.js";

export async function stats(_req, res) {
  const [[users]]    = await pool.query("SELECT COUNT(*) c FROM users WHERE role='user'");
  const [[bikes]]    = await pool.query("SELECT COUNT(*) c FROM bikes");
  const [[available]]= await pool.query("SELECT COUNT(*) c FROM bikes WHERE is_available=1");
  const [[bookings]] = await pool.query("SELECT COUNT(*) c FROM bookings");
  const [[active]]   = await pool.query("SELECT COUNT(*) c FROM bookings WHERE status='active'");
  const [[revenue]]  = await pool.query("SELECT COALESCE(SUM(amount),0) s FROM payments WHERE status='paid'");

  const [revenueTrend] = await pool.query(
    `SELECT DATE(created_at) d, COALESCE(SUM(amount),0) revenue
     FROM payments WHERE status='paid' AND created_at >= DATE_SUB(NOW(), INTERVAL 14 DAY)
     GROUP BY DATE(created_at) ORDER BY d ASC`
  );
  const [bookingTrend] = await pool.query(
    `SELECT DATE(created_at) d, COUNT(*) count
     FROM bookings WHERE created_at >= DATE_SUB(NOW(), INTERVAL 14 DAY)
     GROUP BY DATE(created_at) ORDER BY d ASC`
  );
  const [popular] = await pool.query(
    `SELECT bk.id, bk.name, bk.image_url, COUNT(b.id) bookings
     FROM bikes bk LEFT JOIN bookings b ON b.bike_id=bk.id
     GROUP BY bk.id ORDER BY bookings DESC LIMIT 5`
  );
  const [recent] = await pool.query(
    `SELECT b.id, b.total_cost, b.status, b.created_at,
            u.name user_name, bk.name bike_name
     FROM bookings b JOIN users u ON u.id=b.user_id JOIN bikes bk ON bk.id=b.bike_id
     ORDER BY b.created_at DESC LIMIT 8`
  );

  res.json({
    totalUsers: users.c,
    totalBikes: bikes.c,
    availableBikes: available.c,
    totalBookings: bookings.c,
    activeRentals: active.c,
    revenue: Number(revenue.s),
    revenueTrend, bookingTrend, popular, recent,
  });
}

export async function listUsers(_req, res) {
  const [rows] = await pool.query(
    "SELECT id,name,email,phone,role,avatar_url,created_at FROM users ORDER BY created_at DESC"
  );
  res.json({ users: rows });
}

export async function deleteUser(req, res) {
  if (Number(req.params.id) === req.user.id)
    return res.status(400).json({ message: "Cannot delete yourself" });
  const [r] = await pool.query("DELETE FROM users WHERE id=?", [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User deleted" });
}
