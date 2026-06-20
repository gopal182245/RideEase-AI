import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [busy, setBusy] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateProfile(form);
      toast.success("Profile updated");
    } catch { toast.error("Could not update"); }
    finally { setBusy(false); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-display font-bold">Your profile</h1>
      <div className="card p-8 mt-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 grid place-items-center text-2xl text-white font-bold">
            {user?.name?.[0]}
          </div>
          <div>
            <div className="font-semibold">{user?.name}</div>
            <div className="text-sm text-slate-500">{user?.email}</div>
            <span className="badge bg-brand-500/10 text-brand-600 mt-1 capitalize">{user?.role}</span>
          </div>
        </div>

        <form onSubmit={save} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-sm font-semibold">Full name</span>
            <input className="input mt-2" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Phone</span>
            <input className="input mt-2" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </label>
          <button className="btn-primary" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
        </form>
      </div>
    </motion.div>
  );
}
