import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { authApi } from "../services/api/auth.api";
import useAuth from "../hooks/useAuth";

export default function SignupPage() {
  const navigate = useNavigate();
  const { setToken, setRole, setUserName } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await authApi.signup(form);
      setToken(response?.data?.token || "");
      setRole(response?.data?.role || "user");
      setUserName(response?.data?.name || form.name);
      toast.success("Account created successfully");
      navigate("/app/dashboard");
    } catch (err) {
      const message = err.message || "Signup failed";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-indigo-500/50 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060a16] px-6 py-12 text-slate-100">
      <div className="w-full max-w-md rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 backdrop-blur-xl">
        <h1 className="text-2xl font-bold text-white">Create your account</h1>
        <p className="mt-2 text-sm text-slate-400">Sign up as user to submit and track inquiries.</p>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Name</label>
            <input name="name" required value={form.name} onChange={onChange} className={inputClass} placeholder="Your name" />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Email</label>
            <input name="email" type="email" required value={form.email} onChange={onChange} className={inputClass} placeholder="you@company.com" />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Password</label>
            <input name="password" type="password" minLength={6} required value={form.password} onChange={onChange} className={inputClass} placeholder="Minimum 6 characters" />
          </div>

          {error ? <p className="text-sm text-rose-300">{error}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
