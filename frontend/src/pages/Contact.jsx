import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    toast.success("Thanks! We'll be in touch soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-4xl font-display font-bold">Get in touch</h1>
        <p className="text-slate-500 mt-2">We typically reply within 1 business day.</p>

        <div className="mt-8 space-y-4 text-sm">
          <Item icon={<FiMail />} label="Email" value="hello@rideease.ai" />
          <Item icon={<FiPhone />} label="Phone" value="+91 99999 00000" />
          <Item icon={<FiMapPin />} label="HQ" value="Koramangala, Bengaluru, India" />
        </div>
      </div>

      <form onSubmit={submit} className="card p-8 space-y-4">
        <input required placeholder="Your name" className="input"
          value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Email" className="input"
          value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <textarea required rows={5} placeholder="How can we help?" className="input"
          value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
        <button className="btn-primary w-full">Send message</button>
      </form>
    </motion.div>
  );
}

function Item({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-brand-500/10 text-brand-500 grid place-items-center">{icon}</div>
      <div>
        <div className="text-xs uppercase text-slate-400">{label}</div>
        <div className="font-semibold">{value}</div>
      </div>
    </div>
  );
}
