import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiTrash2 } from "react-icons/fi";
import api from "../../api/client";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get("/admin/users");
    setUsers(data.users); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Delete this user?")) return;
    try { await api.delete(`/admin/users/${id}`); toast.success("Deleted"); load(); }
    catch (e) { toast.error(e.response?.data?.message || "Failed"); }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-display font-bold">Users</h1>
      <p className="text-slate-500 mb-6">All registered users.</p>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-slate-50 dark:bg-slate-800 text-left">
            <tr>
              <th className="p-3">User</th><th className="p-3">Phone</th><th className="p-3">Role</th>
              <th className="p-3">Joined</th><th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={5} className="p-6"><div className="skeleton h-12" /></td></tr>
              : users.map(u => (
                <tr key={u.id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="p-3">
                    <div className="font-medium">{u.name}</div>
                    <div className="text-xs text-slate-500">{u.email}</div>
                  </td>
                  <td className="p-3">{u.phone || "—"}</td>
                  <td className="p-3"><span className="badge bg-brand-500/10 text-brand-600 capitalize">{u.role}</span></td>
                  <td className="p-3 text-xs">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td className="p-3 text-right">
                    {u.role !== "admin" && (
                      <button onClick={() => remove(u.id)} className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg">
                        <FiTrash2 />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
