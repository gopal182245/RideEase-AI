import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function StatsCounter({ value, label, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const target = Number(value);
    const duration = 1500;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.floor(target * (0.2 + 0.8 * p * (2 - p))));
      if (p < 1) requestAnimationFrame(tick);
      else setN(target);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-brand-500 to-purple-600 bg-clip-text text-transparent">
        {n.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-sm text-slate-600 dark:text-slate-400">{label}</div>
    </motion.div>
  );
}
