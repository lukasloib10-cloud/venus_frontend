import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import PageTransition from "../components/PageTransition";

export default function AppShellLayout() {
  return (
    <div className="relative grid min-h-screen grid-cols-[260px_1fr] bg-[#060a16] text-slate-100">
      {/* Background ambient glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-16 h-[500px] w-[500px] rounded-full bg-indigo-600/[0.05] blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-600/[0.05] blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-purple-600/[0.04] blur-[100px]" />
      </div>

      {/* Sidebar — fixed height */}
      <Sidebar />

      {/* Main content — scrollable */}
      <main className="overflow-y-auto p-6 lg:p-8">
        <PageTransition>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </PageTransition>
      </main>
    </div>
  );
}
