import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiSearch, FiZap, FiShield, FiClock, FiMapPin, FiStar } from "react-icons/fi";
import api from "../api/client";
import BikeCard from "../components/BikeCard";
import StatsCounter from "../components/StatsCounter";

const features = [
  { icon: <FiZap />,    title: "E-Bikes & Cycles", desc: "Premium electric and classic bikes for every ride." },
  { icon: <FiShield />, title: "Insured Rides",    desc: "Every booking comes with full safety coverage." },
  { icon: <FiClock />,  title: "Hourly or Daily",  desc: "Flexible pricing that fits your schedule." },
  { icon: <FiMapPin />, title: "Pan-India Network",desc: "Pick up & drop at any of our 50+ city hubs." },
];

const steps = [
  { n: "01", t: "Sign Up Free", d: "Create your RideEase account in under a minute." },
  { n: "02", t: "Pick Your Bike", d: "Browse, filter and book the perfect ride." },
  { n: "03", t: "Ride & Pay", d: "Unlock, ride, return. Pay only for what you use." },
];

const testimonials = [
  { name: "Aarav S.", role: "Daily Commuter", text: "RideEase changed my morning commute. The e-bikes are buttery smooth." },
  { name: "Priya M.", role: "Travel Blogger",  text: "Booked a cruiser for a Goa weekend. Smoothest experience ever." },
  { name: "Karan R.", role: "Engineering Student", text: "Affordable, fast, and the app is gorgeous. 10/10." },
];

const faqs = [
  { q: "Do I need a license to ride?", a: "For e-bikes under 25 km/h, no license is required. Premium e-bikes may need a valid two-wheeler license." },
  { q: "What happens if I damage the bike?", a: "All rides include basic insurance. Major damage may incur a deductible up to ₹2,000." },
  { q: "Can I extend my booking?", a: "Yes, you can extend from the My Bookings page as long as the bike is still available." },
  { q: "Is there a security deposit?", a: "No deposit required for verified accounts." },
];

export default function Home() {
  const [bikes, setBikes] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    api.get("/bikes?available=1").then(({ data }) => setBikes(data.bikes.slice(0, 6)));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="badge bg-brand-500/10 text-brand-600 dark:text-brand-300 mb-4"
            >
              <FiZap /> Smart Mobility · 2026
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.05]"
            >
              Ride the future.
              <span className="block bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Rent in seconds.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl"
            >
              India's most premium bike & e-bike rental network. Unlock, ride, and return —
              all from one beautifully simple app.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="mt-8 glass rounded-2xl p-2 flex items-center gap-2 max-w-md"
            >
              <FiSearch className="ml-3 text-slate-400" />
              <input
                value={q} onChange={e => setQ(e.target.value)}
                placeholder="Search bikes, cities, brands…"
                className="flex-1 bg-transparent outline-none px-2 py-2 text-sm"
              />
              <Link to={`/bikes?search=${encodeURIComponent(q)}`} className="btn-primary py-2 px-4 text-sm">
                Search
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/bikes" className="btn-primary">Browse Bikes <FiArrowRight /></Link>
              <Link to="/register" className="btn-ghost">Create Account</Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/30 to-purple-500/30 blur-3xl rounded-full" />
            <img
              src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1200&q=80"
              alt="Premium e-bike"
              className="relative rounded-3xl shadow-2xl animate-float"
            />
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatsCounter value={4500} label="Bikes in Fleet" suffix="+" />
          <StatsCounter value={120000} label="Happy Riders" suffix="+" />
          <StatsCounter value={50} label="Cities Served" suffix="+" />
          <StatsCounter value={980000} label="Rides Completed" suffix="+" />
        </div>
      </section>

      {/* POPULAR BIKES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold">Popular Right Now</h2>
              <p className="text-slate-500 mt-2">Most-loved bikes in your city.</p>
            </div>
            <Link to="/bikes" className="hidden md:inline-flex btn-ghost py-2 px-4 text-sm">
              View all <FiArrowRight />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map(b => <BikeCard key={b.id} bike={b} />)}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center">Why RideEase AI</h2>
          <p className="text-slate-500 text-center mt-2 max-w-2xl mx-auto">
            We obsess over every detail so your ride feels effortless.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {features.map((f, i) => (
              <motion.div key={f.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 text-white grid place-items-center text-xl">
                  {f.icon}
                </div>
                <h3 className="mt-4 font-display font-bold text-lg">{f.title}</h3>
                <p className="text-sm text-slate-500 mt-2">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {steps.map((s, i) => (
              <motion.div key={s.n}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="card p-8"
              >
                <div className="text-5xl font-display font-bold bg-gradient-to-r from-brand-500 to-purple-600 bg-clip-text text-transparent">
                  {s.n}
                </div>
                <h3 className="mt-4 font-display font-bold text-xl">{s.t}</h3>
                <p className="text-slate-500 mt-2">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center">Loved by riders</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {testimonials.map((t, i) => (
              <motion.div key={t.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="flex gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => <FiStar key={i} fill="currentColor" />)}
                </div>
                <p className="mt-4 text-slate-700 dark:text-slate-300">"{t.text}"</p>
                <div className="mt-4 font-semibold">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center">Frequently asked</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="card p-5 group">
                <summary className="cursor-pointer font-semibold flex justify-between items-center">
                  {f.q}
                  <span className="text-brand-500 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden p-12 md:p-16 text-white text-center bg-gradient-to-br from-brand-500 via-brand-600 to-purple-700 shadow-glow">
            <h2 className="text-3xl md:text-5xl font-display font-bold">Ready to roll?</h2>
            <p className="mt-3 text-white/80 max-w-xl mx-auto">
              Join 120,000+ riders already moving smarter with RideEase AI.
            </p>
            <Link to="/register" className="mt-8 inline-flex items-center gap-2 bg-white text-brand-700 font-bold rounded-xl px-6 py-3 hover:scale-105 transition">
              Start Riding Free <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
