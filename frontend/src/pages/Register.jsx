import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register, loading } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      toast.success("Account created!");
      nav("/");
    } catch (e) {
      toast.error(e.response?.data?.message || "Could not register");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="min-h-[80vh] grid place-items-center px-4 bg-hero-gradient">
      <form onSubmit={submit} className="glass rounded-3xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-display font-bold">Create your account</h1>
        <p className="text-slate-500 mt-1">Free forever. No card required.</p>

        <div className="mt-6 space-y-4">
          <input required placeholder="Full name" className="input"
            value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input type="email" required placeholder="Email" className="input"
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone (optional)" className="input"
            value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <input type="password" required minLength={6} placeholder="Password (6+ chars)" className="input"
            value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>

        <button className="btn-primary mt-6 w-full" disabled={loading}>
          {loading ? "Creating…" : "Create account"}
        </button>

        <p className="text-sm text-center mt-4">
          Have an account? <Link to="/login" className="text-brand-500 font-semibold">Sign in</Link>
        </p>
      </form>
    </motion.div>
  );
}
