import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl md:text-5xl font-display font-bold">About RideEase AI</h1>
      <p className="text-lg text-slate-600 dark:text-slate-300 mt-6 leading-relaxed">
        RideEase AI is a next-generation urban mobility platform on a mission to make
        sustainable transportation effortless. Founded in 2026, we operate the largest
        smart e-bike and bicycle network across Indian cities.
      </p>
      <p className="text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
        Our fleet is engineered for safety, designed for comfort, and powered by
        data — every bike is monitored in real time and rebalanced by AI so the
        nearest available ride is always within walking distance.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {[
          ["Our mission", "Cut urban emissions one ride at a time."],
          ["Our team", "60+ engineers, designers and operators across 5 cities."],
          ["Our backers", "Backed by leading climate and mobility funds."],
        ].map(([t, d]) => (
          <div key={t} className="card p-6">
            <h3 className="font-display font-bold">{t}</h3>
            <p className="text-sm text-slate-500 mt-2">{d}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
