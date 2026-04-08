import { Fragment, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function StatusBadge({ status }) {
  const config = {
    replied: {
      bg: "bg-emerald-500/12",
      text: "text-emerald-300",
      dot: "bg-emerald-400",
      border: "border-emerald-500/20",
      label: "Replied",
    },
    in_review: {
      bg: "bg-cyan-500/12",
      text: "text-cyan-300",
      dot: "bg-cyan-400",
      border: "border-cyan-500/20",
      label: "In Review",
    },
    new: {
      bg: "bg-amber-500/12",
      text: "text-amber-300",
      dot: "bg-amber-400 animate-pulse",
      border: "border-amber-500/20",
      label: "New",
    },
  };
  const s = config[status] || config.new;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg border ${s.border} ${s.bg} px-2.5 py-1 text-[11px] font-semibold ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

function ServiceIcon({ service }) {
  const icons = {
    "AI Solutions": "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z",
    "Web Development": "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
    Chatbots: "M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z",
    Automation: "M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21",
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[service] || icons["AI Solutions"]} />
    </svg>
  );
}

function InquiryDetail({ inquiry }) {
  return (
    <motion.tr
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
    >
      <td colSpan={5} className="px-5 pb-5">
        <div className="rounded-xl border border-indigo-500/10 bg-indigo-500/[0.03] p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Message</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                {inquiry.message || "No message provided."}
              </p>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Service</p>
                <p className="mt-1 text-sm text-slate-300">{inquiry.service}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Submitted</p>
                <p className="mt-1 text-sm text-slate-300">
                  {new Date(inquiry.createdAt).toLocaleDateString("en-US", {
                    weekday: "short", month: "long", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit",
                  })}
                </p>
              </div>
              {inquiry.file && (
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Attachment</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-indigo-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                    </svg>
                    {inquiry.file.originalName || "Attached file"}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Admin reply */}
          {inquiry.adminReply && (
            <div className="mt-4 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.05] p-4">
              <div className="flex items-center gap-2 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">Admin Reply</p>
                {inquiry.repliedAt && (
                  <span className="text-[10px] text-emerald-500/60 ml-auto">
                    {new Date(inquiry.repliedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-emerald-200/80">{inquiry.adminReply}</p>
            </div>
          )}

          {!inquiry.adminReply && (
            <div className="mt-4 rounded-xl border border-white/[0.04] bg-white/[0.02] p-4 text-center">
              <p className="text-xs text-slate-500">No reply yet. We'll respond within 24 hours.</p>
            </div>
          )}
        </div>
      </td>
    </motion.tr>
  );
}

export default function InquiryTable({ inquiries = [], loading = false, error = "" }) {
  const [expandedId, setExpandedId] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter((item) =>
      [item.name, item.email, item.service, item.message, item.status]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [inquiries, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const startIndex = (page - 1) * pageSize;
  const paginated = filtered.slice(startIndex, startIndex + pageSize);

  if (loading) {
    return (
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-6">
        <div className="space-y-3">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="h-10 w-10 animate-pulse rounded-xl bg-white/[0.04]" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 animate-pulse rounded-lg bg-white/[0.04]" />
                <div className="h-3 w-1/2 animate-pulse rounded-lg bg-white/[0.03]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-rose-500/20 bg-rose-500/[0.06] p-5 text-sm text-rose-300">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        {error}
      </div>
    );
  }

  if (!inquiries.length) {
    return (
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <p className="text-base font-medium text-white">No inquiries yet</p>
        <p className="mt-1 text-sm text-slate-400">Submit an inquiry from the homepage to get started.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm"
    >
      <div className="border-b border-white/[0.06] p-4">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search project details, service, message..."
          className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-indigo-500/50"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02]">
              <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Inquiry</th>
              <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Service</th>
              <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Status</th>
              <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Date</th>
              <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Action</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {paginated.map((item, idx) => (
                <Fragment key={item._id}>
                  <motion.tr
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className={`group cursor-pointer border-b border-white/[0.04] transition-colors ${
                      expandedId === item._id ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                    } ${idx === paginated.length - 1 && expandedId !== item._id ? "!border-b-0" : ""}`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-xs font-bold text-indigo-300">
                          {(item.name || item.email).charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white">{item.name || "—"}</p>
                          <p className="truncate text-xs text-slate-500">{item.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-slate-300">
                        <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-slate-400">
                          <ServiceIcon service={item.service} />
                        </div>
                        <span className="text-sm">{item.service}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-500">
                          {new Date(item.createdAt).toLocaleDateString("en-US", {
                            month: "short", day: "numeric", year: "numeric",
                          })}
                        </span>
                        <span className="text-[11px] text-slate-600">#{startIndex + idx + 1}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setExpandedId(expandedId === item._id ? null : item._id)}
                        className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-indigo-500/40 hover:text-indigo-300"
                      >
                        {expandedId === item._id ? "Hide" : "View"}
                      </button>
                    </td>
                  </motion.tr>
                  {expandedId === item._id && (
                    <InquiryDetail inquiry={item} />
                  )}
                </Fragment>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3 text-xs text-slate-400">
        <p>
          Showing {filtered.length ? startIndex + 1 : 0}-{Math.min(startIndex + pageSize, filtered.length)} of {filtered.length}
        </p>
        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-white/[0.1] px-2.5 py-1 disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-slate-300">Page {page}/{totalPages}</span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-white/[0.1] px-2.5 py-1 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
  );
}
