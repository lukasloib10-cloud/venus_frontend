import React, { useMemo, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import toast from "react-hot-toast";
import { inquiryApi } from "../services/api/inquiry.api";
import useAuth from "../hooks/useAuth";

/* ───────────────────────── DATA ───────────────────────── */

const services = [
  {
    title: "AI & Machine Learning",
    description:
      "Predictive modeling, NLP pipelines, and custom ML solutions that turn raw data into strategic advantage.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a4 4 0 014 4v1h1a3 3 0 013 3v2a3 3 0 01-3 3h-1v1a4 4 0 01-8 0v-1H7a3 3 0 01-3-3v-2a3 3 0 013-3h1V6a4 4 0 014-4z" />
        <circle cx="10" cy="10" r="1" fill="currentColor" />
        <circle cx="14" cy="10" r="1" fill="currentColor" />
        <path d="M9 14c.6 1.2 1.8 2 3 2s2.4-.8 3-2" strokeLinecap="round" />
      </svg>
    ),
    gradient: "from-violet-500 to-indigo-600",
    glow: "shadow-violet-500/20",
  },
  {
    title: "Chatbot Development",
    description:
      "Context-aware conversational AI for support, sales, and internal operations — available 24/7.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 10h.01M12 10h.01M16 10h.01" strokeLinecap="round" strokeWidth="2" />
      </svg>
    ),
    gradient: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/20",
  },
  {
    title: "Web Development",
    description:
      "Modern, performant, and scalable web platforms — from landing pages to full-stack SaaS products.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8l3 3-3 3M13 14h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    gradient: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/20",
  },
  {
    title: "Automation Solutions",
    description:
      "Eliminate manual workflows with intelligent automation — improve speed, reliability, and efficiency.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    gradient: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/20",
  },
];

const stats = [
  { label: "Projects Delivered", value: 120, suffix: "+" },
  { label: "Hours Automated", value: 35, suffix: "k+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
  { label: "Enterprise Clients", value: 45, suffix: "+" },
];

const processSteps = [
  { step: "01", title: "Discovery", desc: "We understand your goals, challenges, and technology landscape." },
  { step: "02", title: "Strategy", desc: "Architecture and roadmap tailored for scalable solutions." },
  { step: "03", title: "Build", desc: "Agile development with continuous feedback loops." },
  { step: "04", title: "Launch & Scale", desc: "Production deploy, monitoring, and iterative improvements." },
];

const testimonials = [
  {
    name: "Arjun Mehta",
    role: "CTO, Finova",
    text: "Venus AI delivered a machine learning pipeline that cut our fraud detection time by 80%. Incredible team.",
    avatar: "AM",
  },
  {
    name: "Priya Deshmukh",
    role: "Head of Product, HealthSync",
    text: "Their chatbot handles 70% of our support tickets autonomously. The ROI was visible within weeks.",
    avatar: "PD",
  },
  {
    name: "Rahul Kapoor",
    role: "Founder, ScaleGrid",
    text: "From concept to production in 6 weeks — Venus AI moves fast without sacrificing quality.",
    avatar: "RK",
  },
];

const techStack = [
  "Python", "TensorFlow", "React", "Node.js", "AWS", "Docker",
  "LangChain", "PostgreSQL",
];

/* ───────────────────────── UTILITY COMPONENTS ───────────────────────── */

function AnimatedCounter({ target, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / (duration * 60));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function SectionLabel({ children }) {
  return (
    <span className="landing-badge">
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/* ───────────────────────── NAVBAR ───────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const handleLogout = () => {
    logout();
    toast.success("Signed out successfully");
    navigate("/");
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.06] bg-[#0a0f1e]/80 shadow-2xl shadow-black/30 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/25">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-lg font-bold text-white">
            Venus <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">AI</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <div className="ml-4 flex items-center gap-3">
            {token ? (
              <>
                <Link
                  to="/app/dashboard"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-white/[0.1] px-5 py-2.5 text-sm font-semibold text-slate-300 transition-all hover:border-rose-500/30 hover:text-rose-400"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Sign Up
                </Link>
                <Link
                  to="/login"
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:brightness-110"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/[0.06] md:hidden"
          aria-label="Toggle menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/[0.06] bg-[#0a0f1e]/95 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            {token ? (
              <>
                <Link
                  to="/app/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  Go to Dashboard
                </Link>
                <button
                  onClick={() => { setMobileOpen(false); handleLogout(); }}
                  className="mt-1 rounded-xl border border-white/[0.1] px-5 py-3 text-center text-sm font-semibold text-slate-300"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/signup"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Create Account
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </header>
  );
}

/* ───────────────────────── HERO ───────────────────────── */

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Animated background orbs */}
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="landing-orb landing-orb--1" />
        <div className="landing-orb landing-orb--2" />
        <div className="landing-orb landing-orb--3" />
        <div className="landing-grid" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="mx-auto w-full max-w-7xl px-6 py-20 lg:py-32"
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>AI + ML + Automation</SectionLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-8 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Build the Future with{" "}
            <span className="landing-gradient-text">Intelligent AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            We engineer AI-powered solutions that transform how businesses operate
            — from predictive analytics to intelligent automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600 px-8 py-4 text-sm font-semibold text-white shadow-2xl shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40"
            >
              <span className="relative z-10">Start Your Project</span>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-500 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
            <a
              href="#services"
              className="group flex items-center gap-2 rounded-2xl border border-white/[0.1] bg-white/[0.03] px-8 py-4 text-sm font-semibold text-slate-300 backdrop-blur-sm transition-all hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-white"
            >
              Explore Services
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-20"
          >
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Powered by industry-leading technologies
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────────────────── STATS ───────────────────────── */

function StatsSection() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#0a0f1e]/50 backdrop-blur-sm">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px sm:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            custom={i}
            className="flex flex-col items-center justify-center px-6 py-12 text-center sm:py-16"
          >
            <p className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-medium text-slate-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── SERVICES ───────────────────────── */

function ServicesSection() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="Intelligent Solutions for Modern Businesses"
          subtitle="From concept to production — we build AI-first systems designed for measurable impact."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="grid gap-6 sm:grid-cols-2"
        >
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              custom={i}
              className="landing-card group"
            >
              <div
                className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.gradient} text-white shadow-lg ${service.glow} transition-transform group-hover:scale-110`}
              >
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.description}</p>
              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-indigo-400 opacity-0 transition-all group-hover:opacity-100">
                Learn more
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── PROCESS ───────────────────────── */

function ProcessSection() {
  return (
    <section id="process" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Process"
          title="From Idea to Production"
          subtitle="A proven methodology that ensures quality delivery at every stage."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-14 hidden h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent lg:block" />

          {processSteps.map((item, i) => (
            <motion.div key={item.step} variants={fadeUp} custom={i} className="relative text-center">
              <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 blur-sm" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#0f1629] text-lg font-bold text-indigo-400">
                  {item.step}
                </div>
              </div>
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── ABOUT ───────────────────────── */

function AboutSection() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About Us"
          title="Innovation Meets Execution"
          subtitle="We combine product thinking with AI engineering to ship reliable, scalable solutions."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <div className="landing-card space-y-5 !p-8">
              <p className="text-base leading-relaxed text-slate-300">
                Venus AI is a forward-thinking AI solutions company focused on building
                scalable, intelligent, and user-friendly systems for modern businesses.
              </p>
              <p className="text-base leading-relaxed text-slate-400">
                Our multidisciplinary team of engineers, data scientists, and designers
                helps organizations launch AI-powered products faster while maintaining
                security, performance, and long-term maintainability.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-3">
                {["Fast Delivery", "Scalable Systems", "Enterprise Security", "Expert Team"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20">
                        <svg className="h-3 w-3 text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-slate-300">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Testimonials */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {testimonials.map((t, i) => (
              <motion.div key={t.name} variants={fadeUp} custom={i} className="landing-card !p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-slate-300">"{t.text}"</p>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {t.name} · {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CONTACT ───────────────────────── */

function ContactSection() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    service: "AI Solutions",
    budget: "5k-15k",
    message: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const acceptTypes = useMemo(
    () => [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/zip",
      "application/x-zip-compressed",
    ],
    []
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const processFile = (file) => {
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    const isAllowed = isImage || acceptTypes.includes(file.type);
    const maxSize = 10 * 1024 * 1024;

    if (!isAllowed) {
      setStatus({ type: "error", message: "Unsupported file type. Use PDF, Word, Excel, Images, or ZIP." });
      setSelectedFile(null);
      return;
    }
    if (file.size > maxSize) {
      setStatus({ type: "error", message: "File too large. Max 10MB." });
      setSelectedFile(null);
      return;
    }
    setStatus({ type: "", message: "" });
    setSelectedFile(file);
  };

  const handleFileChange = (e) => {
    processFile(e.target.files?.[0] || null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error("Please sign in to submit inquiry");
      navigate("/login");
      return;
    }

    // Basic client-side validation
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.service.trim() ||
      !formState.budget.trim() ||
      !formState.message.trim()
    ) {
      setStatus({ type: "error", message: "Please fill in Name, Email, Service, Estimated Cost, and Project Details." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const normalizedName = formState.name.trim();
      const normalizedEmail = formState.email.trim().toLowerCase();
      const normalizedMessage = formState.message.trim();
      const commonPayload = {
        name: normalizedName,
        email: normalizedEmail,
        service: formState.service,
        budget: formState.budget,
        message: normalizedMessage,
        company: formState.company?.trim() || "",
      };

      const multipartPayload = new FormData();
      Object.entries(commonPayload).forEach(([key, value]) => {
        if (value) multipartPayload.append(key, value);
      });
      if (selectedFile) multipartPayload.append("file", selectedFile);
      await inquiryApi.submit(multipartPayload);

      setFormState({ name: "", email: "", company: "", service: "AI Solutions", budget: "5k-15k", message: "" });
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setStatus({ type: "success", message: "🎉 Your inquiry has been sent! We'll get back within 24 hours." });
      toast.success("Thanks! Your inquiry has been sent.");
    } catch (error) {
      const msg = error.message || "Something went wrong. Please try again.";
      setStatus({ type: "error", message: msg });
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "landing-input w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-indigo-500/50 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.12)]";

  const contactFeatures = [
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "24-Hour Response",
      desc: "We respond to every inquiry within one business day."
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      title: "NDA Protected",
      desc: "Your ideas are safe with us. NDA available on request."
    },
    {
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
        </svg>
      ),
      title: "Free Consultation",
      desc: "30-minute strategy call to discuss your project scope."
    },
  ];

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
        <div className="absolute bottom-1/3 left-0 h-96 w-96 rounded-full bg-indigo-600/[0.06] blur-[120px]" />
        <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-violet-600/[0.06] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Get a Quote"
          title="Tell Us About Your Project"
          subtitle="Share your requirements and we'll craft a tailored solution for your business."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Left — Info Panel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="space-y-6"
          >
            {contactFeatures.map((feat, i) => (
              <motion.div
                key={feat.title}
                variants={fadeUp}
                custom={i}
                className="landing-card flex items-start gap-4 !p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-indigo-400">
                  {feat.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{feat.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{feat.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Quick contact info */}
            <motion.div variants={fadeUp} custom={3} className="landing-card !p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Direct Contact</p>
              <div className="mt-3 space-y-2">
                <a href="mailto:hello@venusai.com" className="flex items-center gap-2.5 text-sm text-slate-300 transition hover:text-indigo-400">
                  <svg className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  hello@venusai.com
                </a>
                <a href="tel:+919876543210" className="flex items-center gap-2.5 text-sm text-slate-300 transition hover:text-indigo-400">
                  <svg className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  +91 98765 43210
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="landing-card !p-7 sm:!p-9"
          >
            <h3 className="mb-6 text-lg font-semibold text-white">
              Submit Your Inquiry
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="landing-label" htmlFor="contact-name">Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="landing-label" htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="john@company.com"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="landing-label" htmlFor="contact-service">Service Needed *</label>
                <select
                  id="contact-service"
                  name="service"
                  value={formState.service}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="AI Solutions">AI Solutions</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Chatbots">Chatbots</option>
                  <option value="Automation">Automation</option>
                  <option value="Custom Project">Custom Project</option>
                </select>
              </div>
              <div>
                <label className="landing-label" htmlFor="contact-budget">Estimated Budget</label>
                <select
                  id="contact-budget"
                  name="budget"
                  value={formState.budget}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="<5k">Under $5,000</option>
                  <option value="5k-15k">$5,000 – $15,000</option>
                  <option value="15k-50k">$15,000 – $50,000</option>
                  <option value="50k+">$50,000+</option>
                  <option value="not-sure">Not sure yet</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label className="landing-label" htmlFor="contact-message">Project Details *</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Describe what you're looking to build, key features, timeline, and any specific requirements..."
                required
                value={formState.message}
                onChange={handleChange}
                className={inputClass + " resize-none"}
              />
            </div>

            {/* Drag & Drop File Upload */}
            <div className="mt-5">
              <label className="landing-label">Attach Files</label>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`group relative cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all ${
                  isDragging
                    ? "border-indigo-500 bg-indigo-500/[0.08]"
                    : selectedFile
                    ? "border-emerald-500/30 bg-emerald-500/[0.04]"
                    : "border-white/[0.08] bg-white/[0.02] hover:border-indigo-500/30 hover:bg-white/[0.04]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {selectedFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20">
                      <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-white">{selectedFile.name}</p>
                      <p className="text-xs text-slate-400">{formatFileSize(selectedFile.size)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeFile(); }}
                      className="ml-2 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/[0.06] hover:text-rose-400"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] transition group-hover:bg-indigo-500/[0.1]">
                      <svg className="h-6 w-6 text-slate-400 transition group-hover:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                      </svg>
                    </div>
                    <p className="text-sm text-slate-400">
                      <span className="font-medium text-indigo-400">Click to upload</span> or drag & drop
                    </p>
                    <p className="mt-1 text-xs text-slate-500">PDF, DOC, XLS, ZIP, Images · Max 10MB</p>
                  </>
                )}
              </div>
            </div>

            {status.message && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-5 rounded-xl p-4 text-sm ${
                  status.type === "error"
                    ? "border border-rose-500/20 bg-rose-500/[0.08] text-rose-300"
                    : "border border-emerald-500/20 bg-emerald-500/[0.08] text-emerald-300"
                }`}
              >
                {status.message}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-4 text-sm font-semibold text-white shadow-2xl shadow-indigo-500/20 transition-all hover:shadow-indigo-500/35 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                    <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" className="opacity-75" />
                  </svg>
                  Submitting Inquiry...
                </>
              ) : (
                <>
                  Submit Inquiry
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              By submitting, you agree to our privacy policy. We never share your data.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FOOTER ───────────────────────── */

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#060a16]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-sm font-bold text-white">Venus AI</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
            <a href="#home" className="transition hover:text-slate-300">Home</a>
            <a href="#services" className="transition hover:text-slate-300">Services</a>
            <a href="#process" className="transition hover:text-slate-300">Process</a>
            <a href="#about" className="transition hover:text-slate-300">About</a>
            <a href="#contact" className="transition hover:text-slate-300">Contact</a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { label: "LinkedIn", icon: "M19 3A2 2 0 0121 5v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zM8 18V10H6v8h2zm-1-9.5a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zM18 18v-4.5c0-2.5-1.4-3.5-3-3.5a2.6 2.6 0 00-2.3 1.3V10h-2v8h2v-4.5c0-1 .5-1.8 1.4-1.8s1.4.8 1.4 1.8V18h2.5z" },
              { label: "X", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
              { label: "GitHub", icon: "M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] text-slate-500 transition-all hover:border-white/[0.15] hover:bg-white/[0.04] hover:text-slate-300"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-8 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Venus AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── MAIN COMPONENT ───────────────────────── */

export default function VenusAILandingPage() {
  return (
    <div className="landing-page bg-[#060a16] text-slate-100">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ProcessSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
