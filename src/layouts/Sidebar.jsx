import { NavLink, Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Sidebar() {
  const navigate = useNavigate();
  const { logout, userName, role } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="flex h-screen flex-col border-r border-white/[0.06] bg-[#0a0f1e]/90 backdrop-blur-xl sticky top-0">
      {/* Logo */}
      <div className="px-5 pt-6 pb-5">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-lg font-bold text-white">
            Venus <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">AI</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600">
          Menu
        </p>
        <NavLink
          to="/app/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-indigo-500/[0.15] to-violet-500/[0.08] text-indigo-300 shadow-sm border border-indigo-500/[0.1]"
                : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200 border border-transparent"
            }`
          }
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/app/inquiries"
          className={({ isActive }) =>
            `mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
              isActive
                ? "bg-gradient-to-r from-indigo-500/[0.15] to-violet-500/[0.08] text-indigo-300 shadow-sm border border-indigo-500/[0.1]"
                : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200 border border-transparent"
            }`
          }
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
          <span>Inquiries</span>
        </NavLink>

        {/* Role badge */}
        <div className="mt-6">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600">
            Status
          </p>
          <div className="mx-1 rounded-xl border border-white/[0.04] bg-white/[0.02] p-3 space-y-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Role</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                role === "admin"
                  ? "bg-violet-500/15 text-violet-300 border border-violet-500/20"
                  : "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${role === "admin" ? "bg-violet-400" : "bg-indigo-400"}`} />
                {role === "admin" ? "Administrator" : "User"}
              </span>
            </div>
            <div className="flex items-center gap-1.5 pt-1 border-t border-white/[0.04]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
              <span className="text-[11px] font-medium text-emerald-300">Online</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/[0.06] px-3 py-4 space-y-1">
        {/* User info card */}
        {userName && (
          <div className="mb-2 flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.04] px-3 py-2.5">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white shadow-md shadow-indigo-500/20">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-white leading-tight">{userName}</p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 leading-tight mt-0.5">
                {role === "admin" ? "Admin" : "User"}
              </p>
            </div>
          </div>
        )}

        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] text-slate-400 transition hover:bg-white/[0.04] hover:text-slate-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>Homepage</span>
        </Link>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] text-slate-400 transition hover:bg-rose-500/[0.08] hover:text-rose-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
