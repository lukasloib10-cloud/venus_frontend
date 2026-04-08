import InquiryTable from "../../features/user/components/InquiryTable";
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

export default function UserDashboardPage() {
  const { inquiries, loading, error, refreshInquiries } = useInquiries();
  const { userName } = useAuth();

  const totalInquiries = inquiries.length;
  const pendingCount = inquiries.filter((i) => !i.status || i.status === "pending" || i.status === "new").length;
  const repliedCount = inquiries.filter((i) => i.status === "replied").length;
  const inReviewCount = inquiries.filter((i) => i.status === "in_review").length;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const statCards = [
    {
      label: "Total Inquiries",
      value: totalInquiries,
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      ),
      gradient: "from-indigo-500 to-violet-600",
      bgGlow: "bg-indigo-500/[0.08]",
      textColor: "text-indigo-400",
      borderColor: "border-indigo-500/20",
    },
    {
      label: "Pending",
      value: pendingCount,
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: "from-amber-500 to-orange-600",
      bgGlow: "bg-amber-500/[0.08]",
      textColor: "text-amber-400",
      borderColor: "border-amber-500/20",
    },
    {
      label: "In Review",
      value: inReviewCount,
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
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: "from-emerald-500 to-teal-600",
      bgGlow: "bg-emerald-500/[0.08]",
      textColor: "text-emerald-400",
      borderColor: "border-emerald-500/20",
    },
  ];

  return (
    <motion.section initial="hidden" animate="visible" className="space-y-8">
      {/* Welcome Banner */}
      <motion.div
        variants={fadeUp}
        custom={0}
        className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-r from-indigo-500/[0.08] via-violet-500/[0.05] to-transparent p-7"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/[0.08] blur-[80px]" />
        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-indigo-400">{greeting()}</p>
              <h1 className="mt-1 text-2xl font-bold text-white">
                {userName ? `Welcome back, ${userName}` : "Dashboard"}
              </h1>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">
                Track your submitted service requests, monitor their progress, and stay updated on responses.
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
            {/* Decorative glow */}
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
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-lg shadow-black/20`}>
                {card.icon}
              </div>
            </div>
            {/* Mini progress bar */}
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

      {/* Recent activity + Table */}
      <motion.div variants={fadeUp} custom={5}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">Your Inquiries</h2>
          <span className="rounded-lg bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-500">
            {totalInquiries} total
          </span>
        </div>
        <InquiryTable inquiries={inquiries} loading={loading} error={error} />
      </motion.div>
    </motion.section>
  );
}
