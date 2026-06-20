import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiZap, FiCalendar, FiDollarSign } from "react-icons/fi";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid,
} from "recharts";
import api from "../../api/client";

const cards = [
  { key: "totalUsers",   label: "Total Users",     icon: <FiUsers />,    color: "from-brand-500 to-cyan-500" },
  { key: "totalBikes",   label: "Bikes in Fleet",  icon: <FiZap />,      color: "from-purple-500 to-pink-500" },
  { key: "totalBookings",label: "Bookings",        icon: <FiCalendar />, color: "from-amber-500 to-orange-500" },
  { key: "revenue",      label: "Revenue (₹)",     icon: <FiDollarSign />,color: "from-emerald-500 to-teal-500", prefix: "₹" },
];

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api.get("/admin/stats").then(({ data }) => setS(data)); }, []);

  if (!s) return <div className="grid md:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-32" />)}</div>;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-display font-bold">Overview</h1>
      <p className="text-slate-500 mt-1">A live snapshot of your business.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {cards.map(c => (
          <div key={c.key} className="card p-5 relative overflow-hidden">
            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${c.color} opacity-20 blur-2xl`} />
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} text-white grid place-items-center`}>{c.icon}</div>
            <div className="mt-4 text-2xl font-bold">{c.prefix || ""}{Number(s[c.key]).toLocaleString()}</div>
            <div className="text-sm text-slate-500">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="card p-6">
          <h3 className="font-semibold mb-4">Revenue · last 14 days</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <AreaChart data={s.revenueTrend}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b1ed" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#06b1ed" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
                <XAxis dataKey="d" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#06b1ed" fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold mb-4">Bookings · last 14 days</h3>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={s.bookingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
                <XAxis dataKey="d" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#a855f7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <div className="card p-6">
          <h3 className="font-semibold mb-4">Popular bikes</h3>
          <ul className="space-y-3">
            {s.popular.map(p => (
              <li key={p.id} className="flex items-center justify-between text-sm">
                <span>{p.name}</span>
                <span className="badge bg-brand-500/10 text-brand-600">{p.bookings} rides</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold mb-4">Recent bookings</h3>
          <ul className="space-y-3">
            {s.recent.map(r => (
              <li key={r.id} className="flex items-center justify-between text-sm">
                <div>
                  <div className="font-medium">{r.user_name} · {r.bike_name}</div>
                  <div className="text-xs text-slate-500">{new Date(r.created_at).toLocaleString()}</div>
                </div>
                <span className="font-semibold">₹{Number(r.total_cost).toFixed(0)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
