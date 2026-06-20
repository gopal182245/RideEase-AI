import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiDownload, FiXCircle } from "react-icons/fi";
import api, { uploadsBase } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { downloadBookingReceipt } from "../utils/pdf";

const statusStyles = {
  active:    "bg-emerald-500/10 text-emerald-600",
  completed: "bg-slate-500/10 text-slate-500",
  cancelled: "bg-rose-500/10 text-rose-600",
};

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get("/bookings/mine");
    setBookings(data.bookings);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    if (!confirm("Cancel this booking?")) return;
    try {
      await api.patch(`/bookings/${id}/cancel`);
      toast.success("Booking cancelled");
      load();
    } catch (e) { toast.error(e.response?.data?.message || "Could not cancel"); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-display font-bold">My Bookings</h1>
      <p className="text-slate-500 mt-1">All your past and upcoming rides.</p>

      <div className="mt-8 space-y-4">
        {loading ? [...Array(3)].map((_, i) => <div key={i} className="skeleton h-32" />)
          : bookings.length === 0 ? (
            <div className="card p-12 text-center text-slate-500">No bookings yet. Go grab a ride! 🚴</div>
          ) : bookings.map(b => {
            const img = b.bike_image?.startsWith("/uploads") ? `${uploadsBase}${b.bike_image}` : b.bike_image;
            return (
              <div key={b.id} className="card p-4 md:p-6 flex flex-col md:flex-row gap-4">
                {img && <img src={img} alt={b.bike_name} className="w-full md:w-40 h-32 object-cover rounded-xl" />}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold">{b.bike_name}</h3>
                      <p className="text-xs text-slate-500">{b.bike_brand} • {b.bike_location}</p>
                    </div>
                    <span className={`badge ${statusStyles[b.status]}`}>{b.status}</span>
                  </div>
                  <div className="mt-3 text-sm text-slate-600 dark:text-slate-400 grid grid-cols-2 md:grid-cols-4 gap-2">
                    <div><span className="block text-xs text-slate-400">Start</span>{new Date(b.start_date).toLocaleString()}</div>
                    <div><span className="block text-xs text-slate-400">End</span>{new Date(b.end_date).toLocaleString()}</div>
                    <div><span className="block text-xs text-slate-400">Hours</span>{b.hours}</div>
                    <div><span className="block text-xs text-slate-400">Total</span>₹{Number(b.total_cost).toFixed(2)}</div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button onClick={() => downloadBookingReceipt(b, user)} className="btn-ghost py-2 px-3 text-sm">
                      <FiDownload /> Receipt
                    </button>
                    {b.status === "active" && (
                      <button onClick={() => cancel(b.id)} className="btn-ghost py-2 px-3 text-sm text-rose-600">
                        <FiXCircle /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </motion.div>
  );
}
