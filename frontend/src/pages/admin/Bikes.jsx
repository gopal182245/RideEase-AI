import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import api, { uploadsBase } from "../../api/client";

const empty = {
  name: "", brand: "", type: "bike", category: "city",
  price_per_hour: 50, price_per_day: 299, description: "",
  rating: 4.5, location: "Bengaluru", image_url: "", is_available: 1,
};

export default function AdminBikes() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const editing = !!form.id;

  const load = async () => {
    setLoading(true);
    const { data } = await api.get("/bikes");
    setBikes(data.bikes); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== undefined && v !== "" && k !== "id") fd.append(k, v); });
      if (file) fd.append("image", file);
      if (editing) await api.patch(`/bikes/${form.id}`, fd);
      else        await api.post("/bikes", fd);
      toast.success(editing ? "Bike updated" : "Bike added");
      setOpen(false); setForm(empty); setFile(null); load();
    } catch (e) { toast.error(e.response?.data?.message || "Failed"); }
  };

  const remove = async (id) => {
    if (!confirm("Delete this bike?")) return;
    await api.delete(`/bikes/${id}`); toast.success("Deleted"); load();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold">Bikes</h1>
          <p className="text-slate-500">Manage your entire fleet.</p>
        </div>
        <button onClick={() => { setForm(empty); setFile(null); setOpen(true); }} className="btn-primary">
          <FiPlus /> Add Bike
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800 text-left">
            <tr>
              <th className="p-3">Bike</th><th className="p-3">Type</th><th className="p-3">₹/hr</th>
              <th className="p-3">₹/day</th><th className="p-3">Status</th><th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={6} className="p-6"><div className="skeleton h-12" /></td></tr>
              : bikes.map(b => {
                const img = b.image_url?.startsWith("/uploads") ? `${uploadsBase}${b.image_url}` : b.image_url;
                return (
                  <tr key={b.id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="p-3 flex items-center gap-3">
                      {img ? <img src={img} alt="" className="w-12 h-12 rounded-lg object-cover" /> : <div className="w-12 h-12 rounded-lg bg-slate-100 grid place-items-center">🚴</div>}
                      <div>
                        <div className="font-medium">{b.name}</div>
                        <div className="text-xs text-slate-500">{b.brand}</div>
                      </div>
                    </td>
                    <td className="p-3 capitalize">{b.type}</td>
                    <td className="p-3">₹{Number(b.price_per_hour)}</td>
                    <td className="p-3">₹{Number(b.price_per_day)}</td>
                    <td className="p-3">
                      <span className={`badge ${b.is_available ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600"}`}>
                        {b.is_available ? "Available" : "Rented"}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button onClick={() => { setForm({ ...b }); setFile(null); setOpen(true); }}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"><FiEdit2 /></button>
                      <button onClick={() => remove(b.id)}
                        className="p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 text-rose-600 rounded-lg"><FiTrash2 /></button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-50 p-4" onClick={() => setOpen(false)}>
          <form onSubmit={submit} onClick={e => e.stopPropagation()}
            className="card p-6 w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold">{editing ? "Edit Bike" : "Add Bike"}</h2>
              <button type="button" onClick={() => setOpen(false)}><FiX /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="Name" className="input" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} />
              <input required placeholder="Brand" className="input" value={form.brand}
                onChange={e => setForm({ ...form, brand: e.target.value })} />
              <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option value="bike">Bike</option><option value="ebike">E-Bike</option><option value="scooter">Scooter</option>
              </select>
              <input placeholder="Category" className="input" value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })} />
              <input type="number" step="0.01" required placeholder="Price/hour" className="input" value={form.price_per_hour}
                onChange={e => setForm({ ...form, price_per_hour: e.target.value })} />
              <input type="number" step="0.01" required placeholder="Price/day" className="input" value={form.price_per_day}
                onChange={e => setForm({ ...form, price_per_day: e.target.value })} />
              <input placeholder="Location" className="input" value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })} />
              <input type="number" step="0.1" min="0" max="5" placeholder="Rating" className="input" value={form.rating}
                onChange={e => setForm({ ...form, rating: e.target.value })} />
              <input placeholder="Image URL (optional)" className="input sm:col-span-2" value={form.image_url || ""}
                onChange={e => setForm({ ...form, image_url: e.target.value })} />
              <input type="file" accept="image/*" className="input sm:col-span-2"
                onChange={e => setFile(e.target.files?.[0] || null)} />
              <textarea rows={3} placeholder="Description" className="input sm:col-span-2" value={form.description || ""}
                onChange={e => setForm({ ...form, description: e.target.value })} />
              <label className="flex items-center gap-2 sm:col-span-2 text-sm">
                <input type="checkbox" checked={!!form.is_available}
                  onChange={e => setForm({ ...form, is_available: e.target.checked ? 1 : 0 })} />
                Available for booking
              </label>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
              <button className="btn-primary">{editing ? "Save changes" : "Add bike"}</button>
            </div>
          </form>
        </div>
      )}
    </motion.div>
  );
}
