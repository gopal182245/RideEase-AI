import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiCalendar, FiCreditCard, FiDownload, FiCheckCircle } from "react-icons/fi";
import api, { uploadsBase } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { downloadBookingReceipt } from "../utils/pdf";

export default function Booking() {
  const { bikeId } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();

  const [bike, setBike] = useState(null);
  const now = new Date();
  const [start, setStart] = useState(toLocalInput(addHours(now, 1)));
  const [end, setEnd]     = useState(toLocalInput(addHours(now, 3)));
  const [busy, setBusy]   = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    api.get(`/bikes/${bikeId}`).then(({ data }) => setBike(data.bike));
  }, [bikeId]);

  const cost = useMemo(() => {
    if (!bike) return { hours: 0, total: 0 };
    const ms = new Date(end) - new Date(start);
    if (ms <= 0) return { hours: 0, total: 0 };
    const hours = Math.max(1, Math.ceil(ms / 3600000));
    const days  = Math.floor(hours / 24);
    const rem   = hours - days * 24;
    const total = days * Number(bike.price_per_day) + rem * Number(bike.price_per_hour);
    return { hours, total: Math.round(total * 100) / 100 };
  }, [bike, start, end]);

  const submit = async () => {
    if (cost.total <= 0) return toast.error("Pick a valid date range");
    setBusy(true);
    try {
      const { data } = await api.post("/bookings", {
        bike_id: Number(bikeId),
        start_date: new Date(start).toISOString(),
        end_date:   new Date(end).toISOString(),
      });
      toast.success("Booking confirmed!");
      setConfirmed(data.booking);
    } catch (e) {
      toast.error(e.response?.data?.message || "Could not book");
    } finally { setBusy(false); }
  };

  if (!bike) return <div className="max-w-3xl mx-auto p-12"><div className="skeleton h-72" /></div>;
  const img = bike.image_url?.startsWith("/uploads") ? `${uploadsBase}${bike.image_url}` : bike.image_url;

  if (confirmed) {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto px-4 py-16">
        <div className="card p-10 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 grid place-items-center text-3xl">
            <FiCheckCircle />
          </div>
          <h1 className="text-3xl font-display font-bold mt-4">Booking confirmed</h1>
          <p className="text-slate-500 mt-2">Receipt #RE-{confirmed.id}</p>

          <div className="mt-6 text-left grid grid-cols-2 gap-3 text-sm">
            <Stat label="Bike" value={confirmed.bike_name} />
            <Stat label="Total Paid" value={`₹${Number(confirmed.total_cost).toFixed(2)}`} />
            <Stat label="Start" value={new Date(confirmed.start_date).toLocaleString()} />
            <Stat label="End" value={new Date(confirmed.end_date).toLocaleString()} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <button onClick={() => downloadBookingReceipt(confirmed, user)} className="btn-primary">
              <FiDownload /> Download PDF Receipt
            </button>
            <button onClick={() => nav("/my-bookings")} className="btn-ghost">My Bookings</button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-[1fr,360px] gap-8">
      <div>
        <h1 className="text-3xl font-display font-bold">Book {bike.name}</h1>
        <p className="text-slate-500 mt-1">Choose your ride window — we'll do the math.</p>

        <div className="card p-6 mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold flex items-center gap-2"><FiCalendar /> Start</span>
            <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} className="input mt-2" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold flex items-center gap-2"><FiCalendar /> End</span>
            <input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} className="input mt-2" />
          </label>
        </div>

        <div className="card p-6 mt-6">
          <h3 className="font-semibold flex items-center gap-2"><FiCreditCard /> Mock Payment</h3>
          <p className="text-sm text-slate-500 mt-1">
            This demo uses a simulated card. No real charge will be made.
          </p>
          <button onClick={submit} disabled={busy} className="btn-primary mt-4 w-full">
            {busy ? "Processing…" : `Pay ₹${cost.total.toFixed(2)} & Book`}
          </button>
        </div>
      </div>

      <aside className="card p-6 h-fit sticky top-24">
        {img && <img src={img} alt={bike.name} className="rounded-xl w-full h-40 object-cover" />}
        <h3 className="font-display font-bold mt-4">{bike.name}</h3>
        <p className="text-xs text-slate-500">{bike.brand} • {bike.location}</p>
        <hr className="my-4 border-slate-200 dark:border-slate-800" />
        <div className="space-y-2 text-sm">
          <Row k="Hourly" v={`₹${Number(bike.price_per_hour)}`} />
          <Row k="Daily"  v={`₹${Number(bike.price_per_day)}`} />
          <Row k="Hours"  v={cost.hours} />
        </div>
        <hr className="my-4 border-slate-200 dark:border-slate-800" />
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span><span>₹{cost.total.toFixed(2)}</span>
        </div>
      </aside>
    </motion.div>
  );
}

function Row({ k, v }) {
  return <div className="flex justify-between"><span className="text-slate-500">{k}</span><span>{v}</span></div>;
}
function Stat({ label, value }) {
  return <div className="card p-3"><div className="text-xs text-slate-500">{label}</div><div className="font-semibold">{value}</div></div>;
}
function toLocalInput(d) {
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function addHours(d, h) { const x = new Date(d); x.setHours(x.getHours()+h); return x; }
