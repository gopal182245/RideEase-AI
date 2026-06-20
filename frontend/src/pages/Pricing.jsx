import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";

const plans = [
  { name: "Hourly", price: "₹45+", desc: "Pay only for the hours you ride.", features: ["No commitment", "Helmet included", "City bikes"] },
  { name: "Daily",  price: "₹299+", desc: "Best for weekend adventures.", features: ["24-hour rentals", "Free insurance", "All categories"], featured: true },
  { name: "Monthly",price: "₹4,999", desc: "Unlimited rides across the city.", features: ["Premium fleet", "Priority support", "Swap anytime"] },
];

export default function Pricing() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-display font-bold">Simple, transparent pricing</h1>
        <p className="text-slate-500 mt-3">Pay by the hour, the day, or the month — no hidden fees.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {plans.map(p => (
          <div key={p.name}
            className={`card p-8 ${p.featured ? "ring-2 ring-brand-500 shadow-glow" : ""}`}>
            {p.featured && <span className="badge bg-brand-500 text-white mb-2">Most Popular</span>}
            <h3 className="font-display font-bold text-xl">{p.name}</h3>
            <div className="mt-3 text-4xl font-bold">{p.price}</div>
            <p className="text-slate-500 text-sm mt-2">{p.desc}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {p.features.map(f => (
                <li key={f} className="flex items-center gap-2"><FiCheck className="text-emerald-500" />{f}</li>
              ))}
            </ul>
            <Link to="/bikes" className={`mt-6 block text-center ${p.featured ? "btn-primary" : "btn-ghost"}`}>
              Get started
            </Link>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
