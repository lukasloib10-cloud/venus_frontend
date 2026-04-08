import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const navItems = [
  { label: "Services", href: "/#services", type: "anchor" },
  { label: "Contact", href: "/#contact", type: "anchor" },
  { label: "Dashboard", href: "/app/dashboard", type: "route" },
  { label: "Admin", href: "/app/admin", type: "route" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-lg font-semibold text-white">
          Venus AI
        </Link>
        <div className="hidden items-center gap-4 text-sm md:flex">
          {navItems.map((item) =>
            item.type === "route" ? (
              <NavLink key={item.label} to={item.href} className="group relative py-1 text-slate-200 transition hover:text-white">
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span className={`absolute inset-x-0 -bottom-1 h-px bg-indigo-400 transition ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                  </>
                )}
              </NavLink>
            ) : (
              <a key={item.label} href={item.href} className="group relative py-1 text-slate-200 transition hover:text-white">
                <span>{item.label}</span>
                <span className="absolute inset-x-0 -bottom-1 h-px bg-indigo-400 opacity-0 transition group-hover:opacity-100" />
              </a>
            )
          )}
          <motion.div whileTap={{ scale: 0.95 }}>
            <Link to="/login" className="rounded-xl border border-white/20 px-4 py-2 text-slate-100 transition hover:border-indigo-400/70">
              Login
            </Link>
          </motion.div>
        </div>
      </nav>
    </header>
  );
}
