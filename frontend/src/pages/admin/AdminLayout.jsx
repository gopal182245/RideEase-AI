import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { FiGrid, FiZap, FiCalendar, FiUsers, FiLogOut, FiHome } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/admin",          end: true, icon: <FiGrid />,     label: "Overview" },
  { to: "/admin/bikes",    icon: <FiZap />,                 label: "Bikes" },
  { to: "/admin/bookings", icon: <FiCalendar />,            label: "Bookings" },
  { to: "/admin/users",    icon: <FiUsers />,               label: "Users" },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="min-h-screen grid md:grid-cols-[260px,1fr] bg-slate-50 dark:bg-slate-950">
      <aside className="border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col">
        <Link to="/" className="font-display text-xl font-bold flex items-center gap-2">
          🚴 <span className="bg-gradient-to-r from-brand-500 to-purple-600 bg-clip-text text-transparent">RideEase</span>
        </Link>
        <p className="text-xs text-slate-400 mt-1">Admin Console</p>

        <nav className="mt-8 space-y-1">
          {navItems.map(n => (
            <NavLink key={n.to} to={n.to} end={n.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition
                 ${isActive ? "bg-gradient-to-r from-brand-500/15 to-purple-500/15 text-brand-600 dark:text-brand-300"
                            : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
              {n.icon} {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="text-sm font-semibold">{user?.name}</div>
          <div className="text-xs text-slate-500">{user?.email}</div>
          <div className="mt-4 flex gap-2">
            <Link to="/" className="btn-ghost py-2 px-3 text-xs flex-1"><FiHome /> Site</Link>
            <button onClick={() => { logout(); nav("/"); }} className="btn-ghost py-2 px-3 text-xs">
              <FiLogOut />
            </button>
          </div>
        </div>
      </aside>

      <main className="p-6 md:p-10"><Outlet /></main>
    </div>
  );
}
