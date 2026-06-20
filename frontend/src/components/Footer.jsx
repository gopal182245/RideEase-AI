import { Link } from "react-router-dom";
import { FiInstagram, FiTwitter, FiGithub } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            🚴 <span className="bg-gradient-to-r from-brand-500 to-purple-600 bg-clip-text text-transparent">RideEase AI</span>
          </div>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Smart, sustainable, on-demand bike & e-bike rentals across India.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/bikes">Browse Bikes</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Safety</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Connect</h4>
          <div className="flex gap-3 text-xl">
            <a href="#"><FiTwitter /></a>
            <a href="#"><FiInstagram /></a>
            <a href="#"><FiGithub /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} RideEase AI. Built with React + Express + MySQL.
      </div>
    </footer>
  );
}
