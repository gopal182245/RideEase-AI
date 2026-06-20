import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiStar, FiMapPin, FiZap } from "react-icons/fi";
import { uploadsBase } from "../api/client";

export default function BikeCard({ bike }) {
  const img = bike.image_url?.startsWith("/uploads") ? `${uploadsBase}${bike.image_url}` : bike.image_url;
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="card overflow-hidden group"
    >
      <Link to={`/bikes/${bike.id}`}>
        <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
          {img ? (
            <img src={img} alt={bike.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full grid place-items-center text-5xl">🚴</div>
          )}
          {bike.type === "ebike" && (
            <span className="absolute top-3 left-3 badge bg-gradient-to-r from-brand-500 to-purple-600 text-white">
              <FiZap /> E-Bike
            </span>
          )}
          <span className={`absolute top-3 right-3 badge ${bike.is_available ? "bg-emerald-500/90 text-white" : "bg-rose-500/90 text-white"}`}>
            {bike.is_available ? "Available" : "Rented"}
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-lg leading-tight">{bike.name}</h3>
              <p className="text-xs text-slate-500">{bike.brand} • {bike.category}</p>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
              <FiStar /> {Number(bike.rating).toFixed(1)}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
            <FiMapPin /> {bike.location}
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <span className="text-2xl font-bold">₹{Number(bike.price_per_hour)}</span>
              <span className="text-xs text-slate-500">/hour</span>
            </div>
            <span className="text-xs text-slate-500">₹{Number(bike.price_per_day)}/day</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
