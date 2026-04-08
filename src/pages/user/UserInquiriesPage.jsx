import { motion } from "framer-motion";
import useInquiries from "../../hooks/useInquiries";
import InquiryTable from "../../features/user/components/InquiryTable";

export default function UserInquiriesPage() {
  const { inquiries, loading, error } = useInquiries();

  return (
    <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">My Inquiries</h1>
        <p className="mt-1 text-sm text-slate-400">
          Search project details, paginate records, and view full inquiry information.
        </p>
      </div>
      <InquiryTable inquiries={inquiries} loading={loading} error={error} />
    </motion.section>
  );
}
