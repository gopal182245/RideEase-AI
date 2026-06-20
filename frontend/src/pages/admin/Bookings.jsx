import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../../api/client";

const statusStyles = {
  active: "bg-emerald-500/10 text-emerald-600",
  completed: "bg-slate-500/10 text-slate-500",
  cancelled: "bg-rose-500/10 text-rose-600",
};

export default function AdminBookings() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get("/bookings").then(({ data }) => { setRows(data.bookings); setLoading(false); });
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-display font-bold">Bookings</h1>
      <p className="text-slate-500 mb-6">All customer bookings.</p>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-slate-50 dark:bg-slate-800 text-left">
            <tr>
              <th className="p-3">#</th><th className="p-3">Customer</th><th className="p-3">Bike</th>
              <th className="p-3">When</th><th className="p-3">Hours</th><th className="p-3">Total</th><th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={7} className="p-6"><div className="skeleton h-12" /></td></tr>
              : rows.map(b => (
                <tr key={b.id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="p-3">#{b.id}</td>
                  <td className="p-3">
                    <div className="font-medium">{b.user_name}</div>
                    <div className="text-xs text-slate-500">{b.user_email}</div>
                  </td>
                  <td className="p-3">{b.bike_name}</td>
                  <td className="p-3 text-xs">{new Date(b.start_date).toLocaleDateString()} → {new Date(b.end_date).toLocaleDateString()}</td>
                  <td className="p-3">{b.hours}</td>
                  <td className="p-3 font-semibold">₹{Number(b.total_cost).toFixed(0)}</td>
                  <td className="p-3"><span className={`badge ${statusStyles[b.status]}`}>{b.status}</span></td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
