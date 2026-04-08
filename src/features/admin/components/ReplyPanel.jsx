import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { inquiryApi } from "../../../services/api/inquiry.api";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

function AdminSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-16 animate-pulse rounded-xl bg-white/[0.03]" />
      <div className="h-32 animate-pulse rounded-xl bg-white/[0.03]" />
    </div>
  );
}

function FileAttachment({ file }) {
  if (!file || !file.storedName) return null;

  const token = localStorage.getItem("venus_token");
  const downloadUrl = `${API_BASE}/api/inquiries/files/${file.storedName}`;
  const [previewUrl, setPreviewUrl] = useState("");

  const readFilenameFromHeaders = (res) => {
    const contentDisposition = res.headers.get("content-disposition") || "";
    const utfMatch = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
    if (utfMatch?.[1]) return decodeURIComponent(utfMatch[1]);
    const simpleMatch = contentDisposition.match(/filename="?([^"]+)"?/i);
    return simpleMatch?.[1] || file.originalName || file.storedName || "attachment";
  };

  const handleDownload = async () => {
    try {
      const res = await fetch(downloadUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = readFilenameFromHeaders(res);
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(err.message || "Failed to download file");
    }
  };

  const isImage = file.mimetype?.startsWith("image/");
  const isPdf = file.mimetype === "application/pdf";

  const canPreview = isImage && !!previewUrl;

  useEffect(() => {
    let revokedUrl = "";
    if (!isImage || !token) return () => {};
    fetch(downloadUrl, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!blob) return;
        revokedUrl = window.URL.createObjectURL(blob);
        setPreviewUrl(revokedUrl);
      })
      .catch(() => {});
    return () => {
      if (revokedUrl) window.URL.revokeObjectURL(revokedUrl);
    };
  }, [downloadUrl, isImage, token]);

  return (
    <div className="mt-3 rounded-xl border border-indigo-500/10 bg-indigo-500/[0.04] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${
            isImage ? "bg-pink-500/15" : isPdf ? "bg-rose-500/15" : "bg-indigo-500/15"
          }`}>
            {isImage ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-pink-400">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            ) : isPdf ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-rose-400">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
              </svg>
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">{file.originalName || "Attachment"}</p>
            <p className="text-[11px] text-slate-500">
              {file.mimetype} • {file.size ? (file.size / 1024).toFixed(1) + " KB" : ""}
            </p>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="flex items-center gap-1.5 rounded-lg bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-300 transition-all hover:bg-indigo-500/25"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download
        </button>
      </div>

      {/* Image preview for image files */}
      {canPreview && (
        <div className="mt-3 overflow-hidden rounded-lg border border-white/[0.06]">
          <img
            src={previewUrl}
            alt={file.originalName}
            className="max-h-48 w-full object-contain bg-black/30"
            onError={(e) => { e.target.style.display = "none"; }}
          />
        </div>
      )}
    </div>
  );
}

export default function ReplyPanel({ inquiries = [], loading = false, error = "", onReplied }) {
  const [reply, setReply] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filteredInquiries = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter((item) =>
      [item.name, item.email, item.service, item.status, item.message]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [inquiries, searchTerm]);
  const totalPages = Math.max(1, Math.ceil(filteredInquiries.length / pageSize));
  const pageStart = (page - 1) * pageSize;
  const paginatedInquiries = filteredInquiries.slice(pageStart, pageStart + pageSize);

  const selectedInquiry = inquiries.find((item) => item._id === selectedId);

  async function handleReply() {
    if (!selectedId || !reply.trim()) return;
    setSubmitting(true);
    try {
      await inquiryApi.reply(selectedId, reply);
      toast.success("Reply sent successfully");
      setReply("");
      setSelectedId("");
      if (onReplied) onReplied();
    } catch (err) {
      toast.error(err.message || "Failed to send reply");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <AdminSkeleton />;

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
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </div>
        <p className="text-base font-medium text-white">No inquiries to manage</p>
        <p className="mt-1 text-sm text-slate-400">New messages will appear here.</p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-indigo-500/50 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]";

  return (
    <div className="space-y-4">
      {/* Select */}
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-sm">
        <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
          Select Inquiry
        </label>
        <input
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1);
          }}
          placeholder="Search by name, email, service, status..."
          className={inputClass + " mb-3"}
        />
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className={inputClass}
        >
          <option value="">Choose an inquiry...</option>
          {paginatedInquiries.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name || item.email} — {item.service} ({item.status || "new"})
            </option>
          ))}
        </select>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing {filteredInquiries.length ? pageStart + 1 : 0}-{Math.min(pageStart + pageSize, filteredInquiries.length)} of {filteredInquiries.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-md border border-white/[0.1] px-2 py-1 disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-slate-400">Page {page}/{totalPages}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-md border border-white/[0.1] px-2 py-1 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {paginatedInquiries.map((item) => (
            <div
              key={`quick-${item._id}`}
              className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-slate-300">{item.name || item.email}</p>
                <p className="truncate text-[11px] text-slate-500">{item.service} • {item.status || "new"}</p>
              </div>
              <button
                onClick={() => setSelectedId(item._id)}
                className="rounded-md border border-indigo-500/30 px-2.5 py-1 text-[11px] font-semibold text-indigo-300 transition hover:bg-indigo-500/10"
              >
                View
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Selected inquiry preview */}
      <AnimatePresence>
        {selectedInquiry && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden rounded-2xl border border-indigo-500/15 bg-indigo-500/[0.04]"
          >
            <div className="p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
                  {(selectedInquiry.name || selectedInquiry.email).charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-white">{selectedInquiry.name || "—"}</p>
                    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase ${
                      selectedInquiry.status === "replied"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-amber-500/15 text-amber-300"
                    }`}>
                      {selectedInquiry.status || "new"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{selectedInquiry.email}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-xl bg-white/[0.03] p-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Service</span>
                  <p className="mt-1 text-sm text-slate-300">{selectedInquiry.service}</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Received</span>
                  <p className="mt-1 text-sm text-slate-300">
                    {new Date(selectedInquiry.createdAt).toLocaleDateString("en-US", {
                      month: "long", day: "numeric", year: "numeric"
                    })}
                  </p>
                </div>
              </div>

              {selectedInquiry.message && (
                <div className="mt-3 rounded-xl bg-white/[0.03] p-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Message</span>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{selectedInquiry.message}</p>
                </div>
              )}

              {/* File attachment with download */}
              <FileAttachment file={selectedInquiry.file} />

              {selectedInquiry.adminReply && (
                <div className="mt-3 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.06] p-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">Previous Reply</span>
                  <p className="mt-1 text-sm leading-relaxed text-emerald-200/80">{selectedInquiry.adminReply}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reply textarea */}
      <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 backdrop-blur-sm">
        <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
          Compose Reply
        </label>
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          rows={4}
          className={inputClass + " resize-none"}
          placeholder={selectedInquiry ? `Reply to ${selectedInquiry.name || selectedInquiry.email}...` : "Select an inquiry first..."}
          disabled={!selectedId}
        />

        <div className="mt-4 flex items-center justify-between">
          {selectedInquiry ? (
            <p className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Replying to <span className="font-medium text-slate-300">{selectedInquiry.name || selectedInquiry.email}</span>
            </p>
          ) : (
            <p className="text-xs text-slate-500">Select an inquiry above</p>
          )}

          <button
            onClick={handleReply}
            disabled={submitting || !selectedId || !reply.trim()}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:shadow-indigo-500/30 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                  <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" className="opacity-75" />
                </svg>
                Sending...
              </>
            ) : (
              <>
                Send Reply
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
