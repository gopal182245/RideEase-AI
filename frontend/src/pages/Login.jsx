import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, loading } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const u = await login(form.email, form.password);
      toast.success(`Welcome back, ${u.name.split(" ")[0]}!`);
      nav(loc.state?.from || (u.role === "admin" ? "/admin" : "/"));
    } catch (e) {
      toast.error(e.response?.data?.message || "Login failed");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      className="min-h-[80vh] grid place-items-center px-4 bg-hero-gradient">
      <form onSubmit={submit} className="glass rounded-3xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-display font-bold">Welcome back</h1>
        <p className="text-slate-500 mt-1">Sign in to keep riding.</p>

        <div className="mt-6 space-y-4">
          <input type="email" required placeholder="Email" className="input"
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input type="password" required placeholder="Password" className="input"
            value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>

        <button className="btn-primary mt-6 w-full" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>

        <p className="text-xs text-slate-400 text-center mt-4">
          Demo · admin@rideease.ai / Admin@123 · rider@rideease.ai / Rider@123
        </p>
        <p className="text-sm text-center mt-4">
          New here? <Link to="/register" className="text-brand-500 font-semibold">Create an account</Link>
        </p>
      </form>
    </motion.div>
  );
}
