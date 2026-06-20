import "dotenv/config";
import bcrypt from "bcryptjs";
import { pool } from "../config/db.js";

const bikes = [
  { name: "Voltrix X1 Pro", brand: "Voltrix", type: "ebike", category: "premium",
    price_per_hour: 120, price_per_day: 999, rating: 4.9, location: "Bengaluru",
    description: "Carbon-frame e-bike with 80 km range and torque-sensing pedal assist.",
    image_url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=900&q=80" },
  { name: "UrbanGlide Lite", brand: "Glide", type: "ebike", category: "city",
    price_per_hour: 70, price_per_day: 549, rating: 4.7, location: "Mumbai",
    description: "Lightweight commuter e-bike — perfect for daily city rides.",
    image_url: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=900&q=80" },
  { name: "Trail Apex 29", brand: "Apex", type: "bike", category: "mountain",
    price_per_hour: 55, price_per_day: 399, rating: 4.6, location: "Manali",
    description: "Hardtail mountain bike with hydraulic disc brakes for serious trails.",
    image_url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=900&q=80" },
  { name: "Cruiser Classic", brand: "Heritage", type: "bike", category: "cruiser",
    price_per_hour: 45, price_per_day: 299, rating: 4.4, location: "Goa",
    description: "Beach cruiser with wide handlebars and a comfy saddle.",
    image_url: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=900&q=80" },
  { name: "Bolt Pro S2", brand: "Bolt", type: "ebike", category: "sport",
    price_per_hour: 140, price_per_day: 1149, rating: 4.9, location: "Bengaluru",
    description: "Sport e-bike, carbon frame, 90 km range, top speed 45 km/h.",
    image_url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&q=80" },
  { name: "EcoScoot 50", brand: "Eco", type: "scooter", category: "city",
    price_per_hour: 60, price_per_day: 449, rating: 4.5, location: "Pune",
    description: "Eco-friendly electric scooter with swappable battery.",
    image_url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=900&q=80" },
  { name: "Hybrid Flex 7", brand: "Flex", type: "bike", category: "hybrid",
    price_per_hour: 50, price_per_day: 359, rating: 4.5, location: "Delhi",
    description: "Hybrid bike with 7-speed Shimano gears — city + light trail.",
    image_url: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=900&q=80" },
  { name: "Velocity R1", brand: "Velocity", type: "bike", category: "road",
    price_per_hour: 75, price_per_day: 599, rating: 4.8, location: "Hyderabad",
    description: "Carbon road bike, drop bars, perfect for long highway rides.",
    image_url: "https://images.unsplash.com/photo-1605719124000-10c0fded8d4d?w=900&q=80" },
];

async function run() {
  console.log("🌱  Seeding RideEase database …");

  await pool.query("SET FOREIGN_KEY_CHECKS=0");
  await pool.query("TRUNCATE TABLE payments");
  await pool.query("TRUNCATE TABLE bookings");
  await pool.query("TRUNCATE TABLE bikes");
  await pool.query("TRUNCATE TABLE users");
  await pool.query("SET FOREIGN_KEY_CHECKS=1");

  const adminHash = await bcrypt.hash("Admin@123", 10);
  const userHash  = await bcrypt.hash("Rider@123", 10);

  const [adminRes] = await pool.query(
    "INSERT INTO users (name,email,password_hash,phone,role) VALUES (?,?,?,?,?)",
    ["RideEase Admin", "admin@rideease.ai", adminHash, "+91-99999-00001", "admin"]
  );
  const [userRes] = await pool.query(
    "INSERT INTO users (name,email,password_hash,phone,role) VALUES (?,?,?,?,?)",
    ["Demo Rider", "rider@rideease.ai", userHash, "+91-99999-00002", "user"]
  );

  for (const b of bikes) {
    await pool.query(
      `INSERT INTO bikes
        (name,brand,type,category,price_per_hour,price_per_day,description,image_url,rating,location)
       VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [b.name,b.brand,b.type,b.category,b.price_per_hour,b.price_per_day,
       b.description,b.image_url,b.rating,b.location]
    );
  }

  // Sample completed booking for the demo user
  const [bikesRow] = await pool.query("SELECT id, price_per_hour FROM bikes LIMIT 1");
  const bike = bikesRow[0];
  const start = new Date(Date.now() - 3*24*3600*1000);
  const end   = new Date(start.getTime() + 4*3600*1000);
  const hours = 4;
  const cost  = Number(bike.price_per_hour) * hours;

  const [bk] = await pool.query(
    `INSERT INTO bookings (user_id,bike_id,start_date,end_date,hours,total_cost,status)
     VALUES (?,?,?,?,?,?,?)`,
    [userRes.insertId, bike.id, start, end, hours, cost, "completed"]
  );
  await pool.query(
    `INSERT INTO payments (booking_id,user_id,amount,method,status,txn_ref)
     VALUES (?,?,?,?,?,?)`,
    [bk.insertId, userRes.insertId, cost, "mock_card", "paid", "TXN" + Date.now()]
  );

  console.log("✅  Seed complete");
  console.log(`   admin@rideease.ai / Admin@123  (id=${adminRes.insertId})`);
  console.log(`   rider@rideease.ai / Rider@123  (id=${userRes.insertId})`);
  console.log(`   ${bikes.length} bikes inserted`);
  await pool.end();
}

run().catch((e) => { console.error(e); process.exit(1); });
