import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiSun, FiMoon, FiUser, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/bikes", label: "Bikes" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="text-2xl">🚴</span>
          <span className="bg-gradient-to-r from-brand-500 to-purple-600 bg-clip-text text-transparent">
            RideEase AI
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive ? "text-brand-600 dark:text-brand-400" : "hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggle} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Toggle theme">
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              {user.role === "admin" && (
                <Link to="/admin" className="btn-ghost py-2 px-3 text-sm">Admin</Link>
              )}
              <Link to="/profile" className="btn-ghost py-2 px-3 text-sm flex items-center gap-2">
                <FiUser /> {user.name?.split(" ")[0]}
              </Link>
              <button onClick={() => { logout(); nav("/"); }} className="btn-ghost py-2 px-3 text-sm">
                <FiLogOut />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login" className="btn-ghost py-2 px-3 text-sm">Login</Link>
              <Link to="/register" className="btn-primary py-2 px-4 text-sm">Get Started</Link>
            </div>
          )}

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <>
              {user.role === "admin" && <Link to="/admin" onClick={() => setOpen(false)} className="block px-3 py-2">Admin</Link>}
              <Link to="/profile" onClick={() => setOpen(false)} className="block px-3 py-2">Profile</Link>
              <button onClick={() => { logout(); setOpen(false); nav("/"); }} className="block px-3 py-2 text-left w-full">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="block px-3 py-2">Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="block px-3 py-2 text-brand-600 font-semibold">Get Started</Link>
            </>
          )}
        </div>
      )}
    </motion.header>
  );
}
