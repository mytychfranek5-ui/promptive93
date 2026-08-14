"use client";

import { useState } from "react";
import { Link } from "@/lib/nav";
import {
  Zap,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Building2,
  Globe,
  Mail,
  Phone,
  User,
  Briefcase,
  DollarSign,
  Clock,
  Users,
  MessageSquare,
  Check,
  Send,
  Headphones,
  Cpu,
  Layers,
  Award,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Poland",
  "Germany",
  "France",
  "Canada",
  "Australia",
  "Netherlands",
  "Japan",
  "Singapore",
  "Switzerland",
  "Spain",
  "Italy",
  "Sweden",
  "Norway",
  "Brazil",
  "India",
  "Other / Global",
];

const JOB_ROLES = [
  "Founder / CEO",
  "CTO / VP of Engineering",
  "Product Manager / Lead",
  "Design Director / Lead",
  "Marketing Director",
  "Enterprise Architect",
  "Agency Owner",
  "Other",
];

const BUDGET_OPTIONS = [
  { value: "< $5,000", label: "< $5k", desc: "Starter Pilot" },
  { value: "$5,000 - $15,000", label: "$5k – $15k", desc: "Growth & Team" },
  { value: "$15,000 - $50,000", label: "$15k – $50k", desc: "Custom Pipeline" },
  { value: "$50,000 - $100,000+", label: "$50k – $100k+", desc: "Full Enterprise" },
];

const TIMELINE_OPTIONS = [
  "Immediate (< 2 weeks)",
  "1 Month",
  "1 - 3 Months",
  "Exploratory / Flexible",
];

const COMPANY_SIZE_OPTIONS = [
  "1 - 10 employees",
  "11 - 50 employees",
  "51 - 200 employees",
  "200+ employees",
];

const SOLUTION_TYPES = [
  { id: "enterprise-builder", label: "Enterprise AI Web Builder" },
  { id: "multi-agent", label: "Custom Multi-Agent AI Pipelines" },
  { id: "white-label", label: "White-Label Builder Platform" },
  { id: "design-system", label: "Bespoke Design System Integration" },
  { id: "high-traffic", label: "High-Traffic Web Applications" },
  { id: "dedicated-sla", label: "Dedicated API & SLA Support" },
];

export function ContactSalesPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form 1: Contact Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("United States");
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("Founder / CEO");

  // Form 2: Sales Proposal
  const [budget, setBudget] = useState("$15,000 - $50,000");
  const [timeline, setTimeline] = useState("1 Month");
  const [companySize, setCompanySize] = useState("11 - 50 employees");
  const [selectedSolutions, setSelectedSolutions] = useState<string[]>([
    "Enterprise AI Web Builder",
    "Custom Multi-Agent AI Pipelines",
  ]);
  const [proposalDetails, setProposalDetails] = useState("");
  const [preferredChannel, setPreferredChannel] = useState("Email");

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSolutionToggle = (label: string) => {
    if (selectedSolutions.includes(label)) {
      setSelectedSolutions(selectedSolutions.filter((s) => s !== label));
    } else {
      setSelectedSolutions([...selectedSolutions, label]);
    }
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !companyName.trim()) {
      setErrorMsg("Please fill in all required contact details before proceeding.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg("Please enter a valid business email address.");
      return;
    }

    setStep(2);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const payload = {
        firstName,
        lastName,
        email,
        phone,
        country,
        companyName,
        jobRole,
        budget,
        timeline,
        companySize,
        solutionType: selectedSolutions,
        proposalDetails,
        preferredChannel,
      };

      const res = await fetch("/api/contact-sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit sales proposal.");
      }

      setStep(3); // Success confirmation
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "An error occurred while submitting.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans pb-24">
      {/* ── TOP NAVIGATION BAR (EXIT & BACK) ────────────────────────────── */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-zinc-200 px-4 sm:px-8 py-3 flex items-center justify-between">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 hover:text-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pricing</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 px-3 py-1.5 rounded-lg hover:bg-zinc-100 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/pricing"
            className="w-8 h-8 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 transition-colors"
            title="Close and return to pricing"
          >
            <X className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* ── BRAND SHOWCASE HEADER ──────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 pb-12 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 bg-white">
        {/* Subtle grid backdrop — Linear / Vercel enterprise vibe */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 20%, black 40%, transparent 100%)",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[520px] rounded-full pointer-events-none bg-amber-100/60 blur-[110px]" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          {/* Title & Tagline */}
          <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] text-zinc-950 max-w-4xl mx-auto leading-[1.02]">
            Talk to the team behind{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Promptive AI</span>
              <span
                className="absolute inset-x-0 bottom-1 h-3 sm:h-4 bg-amber-300 -z-0 -skew-x-6"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Custom multi-agent pipelines, dedicated SLAs, bespoke design systems and white-label
            website generation — engineered with our sales engineering team.
          </p>
        </div>
      </section>

      {/* ── MULTI-STEP FORM SECTION ───────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-10">
        {step !== 3 && (
          <div className="mb-8 bg-white/80 border border-zinc-200 rounded-2xl p-4 sm:p-6 shadow-xl">
            {/* Step Progress Header */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-200">
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center transition-colors ${
                    step === 1
                      ? "bg-amber-400 text-zinc-950 font-black shadow-md shadow-amber-500/20"
                      : "bg-emerald-500 text-zinc-950"
                  }`}
                >
                  {step > 1 ? <Check className="w-4 h-4 stroke-[3]" /> : "1"}
                </div>
                <div>
                  <div className="text-xs uppercase font-mono tracking-wider text-zinc-500 font-semibold">
                    Step 1 of 2
                  </div>
                  <div className="text-sm font-bold text-zinc-900">Contact & Company Profile</div>
                </div>
              </div>

              <div className="h-px bg-zinc-100 flex-1 mx-4 hidden sm:block" />

              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center transition-colors ${
                    step === 2
                      ? "bg-amber-400 text-zinc-950 font-black shadow-md shadow-amber-500/20"
                      : "bg-zinc-100 text-zinc-500"
                  }`}
                >
                  2
                </div>
                <div className="text-left">
                  <div className="text-xs uppercase font-mono tracking-wider text-zinc-500 font-semibold">
                    Step 2 of 2
                  </div>
                  <div className="text-sm font-bold text-zinc-900">Sales Proposal & Scope</div>
                </div>
              </div>
            </div>

            {/* Error Message Alert */}
            {errorMsg && (
              <div className="mb-6 p-3.5 rounded-lg bg-red-950/60 border border-red-800/80 text-red-200 text-xs font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form
                  key="step1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleStep1Submit}
                  className="space-y-5"
                >
                  <div className="border-b border-zinc-200/80 pb-3">
                    <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                      <User className="w-5 h-5 text-amber-600" />
                      Your Contact Details
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Tell us who you are so our sales engineering team can tailor our
                      demonstration.
                    </p>
                  </div>

                  {/* First Name & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                        First Name <span className="text-amber-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="e.g. Alex"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                        Last Name <span className="text-amber-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="e.g. Morgan"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                      />
                    </div>
                  </div>

                  {/* Business Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                        Business Email <span className="text-amber-600">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Country & Company Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                        Country / Region <span className="text-amber-600">*</span>
                      </label>
                      <div className="relative">
                        <Globe className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3 pointer-events-none" />
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full pl-10 pr-8 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all appearance-none cursor-pointer"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c} className="bg-white text-zinc-900">
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                        Company / Organization Name <span className="text-amber-600">*</span>
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Acme AI Corp"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Job Role */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                      Your Role / Job Title
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3 pointer-events-none" />
                      <select
                        value={jobRole}
                        onChange={(e) => setJobRole(e.target.value)}
                        className="w-full pl-10 pr-8 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all appearance-none cursor-pointer"
                      >
                        {JOB_ROLES.map((r) => (
                          <option key={r} value={r} className="bg-white text-zinc-900">
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Step 1 Action Button */}
                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-extrabold text-sm hover:bg-amber-300 transition-all shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
                    >
                      <span>Continue to Sales Proposal</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}

              {step === 2 && (
                <motion.form
                  key="step2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleFinalSubmit}
                  className="space-y-6"
                >
                  <div className="border-b border-zinc-200/80 pb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-amber-600" />
                        Sales Proposal & Scope Details
                      </h2>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Specify your budget, project timeline, and key requirements.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-700 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Edit Contact Info</span>
                    </button>
                  </div>

                  {/* Estimated Budget */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-2 flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-amber-600" />
                      Estimated Project / License Budget
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {BUDGET_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setBudget(opt.value)}
                          className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                            budget === opt.value
                              ? "bg-amber-50 border-amber-400 text-amber-800 ring-1 ring-amber-400 shadow-md"
                              : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300"
                          }`}
                        >
                          <div className="text-sm font-bold">{opt.label}</div>
                          <div className="text-[11px] text-zinc-500 mt-0.5">{opt.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline & Company Size */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-amber-600" />
                        Target Timeline / Launch Date
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all appearance-none cursor-pointer"
                      >
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t} value={t} className="bg-white text-zinc-900">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 mb-1.5 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-amber-600" />
                        Company / Team Size
                      </label>
                      <select
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all appearance-none cursor-pointer"
                      >
                        {COMPANY_SIZE_OPTIONS.map((s) => (
                          <option key={s} value={s} className="bg-white text-zinc-900">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Solutions Needed Chips */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-2">
                      Solutions & Features You Are Interested In
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SOLUTION_TYPES.map((sol) => {
                        const isSelected = selectedSolutions.includes(sol.label);
                        return (
                          <button
                            key={sol.id}
                            type="button"
                            onClick={() => handleSolutionToggle(sol.label)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                              isSelected
                                ? "bg-amber-400 text-zinc-950 border-amber-400 shadow-sm"
                                : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            <span>{sol.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Proposal Details / Message */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5 flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-amber-600" />
                      Sales Proposal Details & Custom Scope
                    </label>
                    <textarea
                      rows={4}
                      value={proposalDetails}
                      onChange={(e) => setProposalDetails(e.target.value)}
                      placeholder="Describe your project goals, custom features, target integrations, or specific questions for our engineering leadership..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all resize-none"
                    />
                  </div>

                  {/* Preferred Contact Channel */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                      Preferred Follow-up Communication Channel
                    </label>
                    <div className="flex items-center gap-4 text-xs font-medium text-zinc-700">
                      {["Email", "Google Meet / Video Call", "Phone / WhatsApp"].map((ch) => (
                        <label
                          key={ch}
                          className="flex items-center gap-2 cursor-pointer hover:text-zinc-900"
                        >
                          <input
                            type="radio"
                            name="channel"
                            checked={preferredChannel === ch}
                            onChange={() => setPreferredChannel(ch)}
                            className="accent-amber-400"
                          />
                          <span>{ch}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Step 2 Buttons */}
                  <div className="pt-4 flex items-center justify-between border-t border-zinc-200">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-semibold text-xs transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-amber-400 text-zinc-950 font-extrabold text-sm hover:bg-amber-300 transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50 active:scale-95 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                          <span>Submitting Proposal...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Sales Proposal</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ── STEP 3: SUCCESS CONFIRMATION ───────────────────────────── */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/90 border border-amber-500/40 rounded-3xl p-8 sm:p-12 text-center shadow-lg space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 border border-amber-300 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <span className="bg-amber-50 text-amber-800 font-mono text-xs uppercase px-3 py-1 rounded-full border border-amber-200 font-bold tracking-wider">
                Sales Proposal Received
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-zinc-900">
                Thank You, {firstName}!
              </h2>
              <p className="text-zinc-700 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                Your proposal for <strong className="text-zinc-900">{companyName}</strong> has been
                saved to Supabase and dispatched directly to our sales leadership at{" "}
                <strong className="text-amber-800 underline">fmwebss@gmail.com</strong>.
              </p>
            </div>

            {/* Proposal Recap Card */}
            <div className="max-w-md mx-auto text-left bg-white/80 border border-zinc-200 rounded-xl p-4 text-xs space-y-2 font-mono text-zinc-700">
              <div className="flex justify-between border-b border-zinc-200/80 pb-1.5">
                <span className="text-zinc-500">Contact:</span>
                <span className="text-zinc-900 font-semibold">
                  {firstName} {lastName} ({email})
                </span>
              </div>
              <div className="flex justify-between border-b border-zinc-200/80 pb-1.5">
                <span className="text-zinc-500">Company & Role:</span>
                <span className="text-zinc-800">
                  {companyName} — {jobRole}
                </span>
              </div>
              <div className="flex justify-between border-b border-zinc-200/80 pb-1.5">
                <span className="text-zinc-500">Est. Budget:</span>
                <span className="text-emerald-400 font-bold">{budget}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Timeline:</span>
                <span className="text-zinc-800">{timeline}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="/"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-extrabold text-sm hover:bg-amber-300 transition-all shadow-md shadow-amber-500/20"
              >
                Return to Promptive Dashboard
              </a>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setProposalDetails("");
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-semibold text-sm transition-colors"
              >
                Submit Another Inquiry
              </button>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
}

export default ContactSalesPage;
