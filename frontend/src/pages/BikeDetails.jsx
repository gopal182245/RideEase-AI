import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiStar, FiMapPin, FiZap, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import api, { uploadsBase } from "../api/client";

export default function BikeDetails() {
  const { id } = useParams();
  const [bike, setBike] = useState(null);

  useEffect(() => {
    api.get(`/bikes/${id}`).then(({ data }) => setBike(data.bike));
  }, [id]);

  if (!bike) return <div className="max-w-5xl mx-auto p-12"><div className="skeleton h-96" /></div>;

  const img = bike.image_url?.startsWith("/uploads") ? `${uploadsBase}${bike.image_url}` : bike.image_url;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto px-4 py-12"
    >
      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 aspect-square">
          {img ? <img src={img} alt={bike.name} className="w-full h-full object-cover" />
               : <div className="grid place-items-center h-full text-8xl">🚴</div>}
        </div>
        <div>
          {bike.type === "ebike" && (
            <span className="badge bg-gradient-to-r from-brand-500 to-purple-600 text-white"><FiZap /> E-Bike</span>
          )}
          <h1 className="text-4xl font-display font-bold mt-3">{bike.name}</h1>
          <p className="text-slate-500">{bike.brand} • {bike.category}</p>

          <div className="flex items-center gap-6 mt-4 text-sm">
            <span className="flex items-center gap-1 text-amber-500 font-semibold">
              <FiStar fill="currentColor" /> {Number(bike.rating).toFixed(1)}
            </span>
            <span className="flex items-center gap-1 text-slate-500">
              <FiMapPin /> {bike.location}
            </span>
            <span className={`badge ${bike.is_available ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600"}`}>
              {bike.is_available ? "Available" : "Currently rented"}
            </span>
          </div>

          <p className="mt-6 text-slate-700 dark:text-slate-300 leading-relaxed">
            {bike.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="card p-4">
              <div className="text-xs text-slate-500">Per Hour</div>
              <div className="text-2xl font-bold">₹{Number(bike.price_per_hour)}</div>
            </div>
            <div className="card p-4">
              <div className="text-xs text-slate-500">Per Day</div>
              <div className="text-2xl font-bold">₹{Number(bike.price_per_day)}</div>
            </div>
          </div>

          <ul className="mt-6 space-y-2 text-sm">
            {["Free safety helmet", "24×7 roadside assistance", "Insurance included", "Sanitized before every ride"].map(x => (
              <li key={x} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <FiCheckCircle className="text-emerald-500" /> {x}
              </li>
            ))}
          </ul>

          {bike.is_available ? (
            <Link to={`/booking/${bike.id}`} className="btn-primary mt-8 w-full md:w-auto">
              Book this bike <FiArrowRight />
            </Link>
          ) : (
            <button disabled className="btn-ghost mt-8 w-full md:w-auto opacity-60 cursor-not-allowed">
              Not available
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
