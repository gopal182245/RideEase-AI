import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiSearch, FiFilter } from "react-icons/fi";
import api from "../api/client";
import BikeCard from "../components/BikeCard";

export default function Bikes() {
  const [params, setParams] = useSearchParams();
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: params.get("search") || "",
    type: "", category: "", sort: "",
  });

  const load = async () => {
    setLoading(true);
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(filters).filter(([, v]) => v))
    ).toString();
    const { data } = await api.get(`/bikes${qs ? "?" + qs : ""}`);
    setBikes(data.bikes);
    setLoading(false);
  };

  useEffect(() => { load(); }, [filters]); // eslint-disable-line

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-12"
    >
      <div className="mb-8">
        <h1 className="text-4xl font-display font-bold">Browse Bikes</h1>
        <p className="text-slate-500 mt-2">Discover the perfect ride from our premium fleet.</p>
      </div>

      <div className="glass rounded-2xl p-4 grid md:grid-cols-5 gap-3 mb-8">
        <div className="md:col-span-2 flex items-center gap-2 input">
          <FiSearch className="text-slate-400" />
          <input
            value={filters.search}
            onChange={e => setFilters({ ...filters, search: e.target.value })}
            placeholder="Search…" className="bg-transparent outline-none flex-1"
          />
        </div>
        <select className="input" value={filters.type} onChange={e => setFilters({ ...filters, type: e.target.value })}>
          <option value="">All Types</option>
          <option value="bike">Bike</option>
          <option value="ebike">E-Bike</option>
          <option value="scooter">Scooter</option>
        </select>
        <select className="input" value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All Categories</option>
          <option value="city">City</option>
          <option value="mountain">Mountain</option>
          <option value="road">Road</option>
          <option value="cruiser">Cruiser</option>
          <option value="hybrid">Hybrid</option>
          <option value="sport">Sport</option>
          <option value="premium">Premium</option>
        </select>
        <select className="input" value={filters.sort} onChange={e => setFilters({ ...filters, sort: e.target.value })}>
          <option value="">Sort by</option>
          <option value="price_asc">Price ↑</option>
          <option value="price_desc">Price ↓</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-80" />)}
        </div>
      ) : bikes.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          <FiFilter className="mx-auto text-4xl mb-3" />
          No bikes match your filters.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bikes.map(b => <BikeCard key={b.id} bike={b} />)}
        </div>
      )}
    </motion.div>
  );
}
