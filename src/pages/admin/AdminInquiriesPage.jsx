import { motion } from "framer-motion";
import useInquiries from "../../hooks/useInquiries";
import ReplyPanel from "../../features/admin/components/ReplyPanel";

export default function AdminInquiriesPage() {
  const { inquiries, loading, error, refreshInquiries } = useInquiries();

  return (
    <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">All Inquiries</h1>
        <p className="mt-1 text-sm text-slate-400">
          Search project details, paginate records, view inquiry info, and respond quickly.
        </p>
      </div>
      <ReplyPanel inquiries={inquiries} loading={loading} error={error} onReplied={refreshInquiries} />
    </motion.section>
  );
}
