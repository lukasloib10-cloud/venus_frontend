import ReplyPanel from "../../features/admin/components/ReplyPanel";
import useInquiries from "../../hooks/useInquiries";
import useAuth from "../../hooks/useAuth";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function AdminDashboardPage() {
  const { inquiries, loading, error, refreshInquiries } = useInquiries();
  const { userName } = useAuth();

  const totalInquiries = inquiries.length;
  const newCount = inquiries.filter((i) => !i.status || i.status === "new").length;
  const inReviewCount = inquiries.filter((i) => i.status === "in_review").length;
  const repliedCount = inquiries.filter((i) => i.status === "replied").length;

  const statCards = [
    {
      label: "Total Inquiries",
      value: totalInquiries,
      change: "+3 this week",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H6.911a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661z" />
        </svg>
      ),
      gradient: "from-indigo-500 to-violet-600",
      bgGlow: "bg-indigo-500/[0.08]",
      textColor: "text-indigo-400",
      borderColor: "border-indigo-500/20",
    },
    {
      label: "New",
      value: newCount,
      change: "Needs attention",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
        </svg>
      ),
      gradient: "from-amber-500 to-orange-600",
      bgGlow: "bg-amber-500/[0.08]",
      textColor: "text-amber-400",
      borderColor: "border-amber-500/20",
      urgent: newCount > 0,
    },
    {
      label: "In Review",
      value: inReviewCount,
      change: "Being processed",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      gradient: "from-cyan-500 to-blue-600",
      bgGlow: "bg-cyan-500/[0.08]",
      textColor: "text-cyan-400",
      borderColor: "border-cyan-500/20",
    },
    {
      label: "Resolved",
      value: repliedCount,
      change: "Completed",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      ),
      gradient: "from-emerald-500 to-teal-600",
      bgGlow: "bg-emerald-500/[0.08]",
      textColor: "text-emerald-400",
      borderColor: "border-emerald-500/20",
    },
  ];

  // Recent inquiries for quick view
  const recentInquiries = inquiries.slice(0, 5);

  return (
    <motion.section initial="hidden" animate="visible" className="space-y-8">
      {/* Welcome Banner */}
      <motion.div
        variants={fadeUp}
        custom={0}
        className="relative overflow-hidden rounded-2xl border border-white/[0.06]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/[0.1] via-violet-500/[0.06] to-purple-500/[0.04]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-indigo-500/[0.1] blur-[80px]" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-violet-500/[0.08] blur-[60px]" />
        <div className="relative p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-indigo-500/[0.12] px-3 py-1.5 text-xs font-semibold text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
                Admin Control Center
              </div>
              <h1 className="text-2xl font-bold text-white">
                {userName ? `${userName}'s Admin Panel` : "Admin Panel"}
              </h1>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">
                Review incoming inquiries, manage customer communications, and track resolution progress.
              </p>
            </div>
            <button
              onClick={refreshInquiries}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-indigo-500/30 hover:bg-white/[0.06] hover:text-white active:scale-[0.98]"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            variants={fadeUp}
            custom={i + 1}
            className={`group relative overflow-hidden rounded-2xl border ${card.borderColor} ${card.bgGlow} p-5 transition-all hover:border-opacity-40 hover:shadow-lg hover:shadow-black/20`}
          >
            <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${card.gradient} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  {card.label}
                </p>
                <p className={`mt-2 text-3xl font-bold tracking-tight ${card.textColor}`}>
                  {loading ? (
                    <span className="inline-block h-8 w-12 animate-pulse rounded-lg bg-white/[0.05]" />
                  ) : (
                    card.value
                  )}
                </p>
                <p className="mt-1 text-[10px] font-medium text-slate-500">{card.change}</p>
              </div>
              <div className="relative">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-lg shadow-black/20`}>
                  {card.icon}
                </div>
                {card.urgent && (
                  <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-amber-400 shadow-lg shadow-amber-400/50" />
                  </span>
                )}
              </div>
            </div>
            {/* Progress bar */}
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/[0.04]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: loading ? "0%" : totalInquiries > 0 ? `${(card.value / totalInquiries) * 100}%` : "0%" }}
                transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                className={`h-full rounded-full bg-gradient-to-r ${card.gradient}`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Two column layout: Recent + Reply */}
      <div className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        {/* Recent inquiries quick view */}
        <motion.div variants={fadeUp} custom={5}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Recent Inquiries</h2>
            <span className="rounded-lg bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-500">
              {totalInquiries} total
            </span>
          </div>
          <div className="space-y-3">
            {loading ? (
              [...Array(3)].map((_, idx) => (
                <div key={idx} className="h-20 animate-pulse rounded-2xl bg-white/[0.02]" />
              ))
            ) : recentInquiries.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] py-12 text-center">
                <p className="text-sm text-slate-400">No inquiries yet</p>
              </div>
            ) : (
              recentInquiries.map((inquiry, idx) => (
                <motion.div
                  key={inquiry._id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.08 }}
                  className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all hover:border-white/[0.1] hover:bg-white/[0.03]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white ${
                        inquiry.status === "replied"
                          ? "bg-gradient-to-br from-emerald-500 to-teal-600"
                          : inquiry.status === "in_review"
                          ? "bg-gradient-to-br from-cyan-500 to-blue-600"
                          : "bg-gradient-to-br from-amber-500 to-orange-600"
                      }`}>
                        {(inquiry.name || inquiry.email).charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">{inquiry.name || inquiry.email}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{inquiry.service}</p>
                        <p className="mt-1 line-clamp-1 text-xs text-slate-500">{inquiry.message}</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        inquiry.status === "replied"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : inquiry.status === "in_review"
                          ? "bg-cyan-500/15 text-cyan-300"
                          : "bg-amber-500/15 text-amber-300"
                      }`}>
                        <span className={`h-1 w-1 rounded-full ${
                          inquiry.status === "replied" ? "bg-emerald-400"
                          : inquiry.status === "in_review" ? "bg-cyan-400"
                          : "bg-amber-400"
                        }`} />
                        {inquiry.status || "new"}
                      </span>
                      <p className="mt-1 text-[10px] text-slate-600">
                        {new Date(inquiry.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        {/* Reply Panel */}
        <motion.div variants={fadeUp} custom={6}>
          <div className="mb-4">
            <h2 className="text-base font-semibold text-white">Reply to Inquiry</h2>
          </div>
          <ReplyPanel
            inquiries={inquiries}
            loading={loading}
            error={error}
            onReplied={refreshInquiries}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
