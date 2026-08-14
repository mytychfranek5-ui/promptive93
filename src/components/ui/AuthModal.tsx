"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { X, Mail, Lock, User, Eye, EyeOff, KeyRound, ArrowLeft } from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { Button } from "./Button";
import toast from "react-hot-toast";
import beeLogo from "@/assets/images/bee_logo_1786551799702.jpg";

type VerifyStep = "form" | "verify";

export function AuthModal() {
  const { authModalOpen, authModalMode, closeAuth, openAuth, register, login } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [verifyToken, setVerifyToken] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [verifyStep, setVerifyStep] = useState<VerifyStep>("form");

  const isRegister = authModalMode === "register";

  const reset = () => {
    setName("");
    setEmail("");
    setPassword("");
    setCode("");
    setVerifyToken("");
    setVerifyStep("form");
  };

  const handleClose = () => {
    reset();
    closeAuth();
  };

  // Step 1: Send verification code
  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to send code");
      } else {
        setVerifyToken(data.token || "");
        toast.success(`Verification code sent to ${email}`);
        setVerifyStep("verify");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify code + register
  const handleVerifyAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const verifyRes = await fetch("/api/auth/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: verifyToken, code }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyRes.ok) {
        toast.error(verifyData.error || "Invalid code");
        setLoading(false);
        return;
      }
      // Code verified — register via Supabase
      const res = await register(name, email, password);
      if (res.ok) {
        toast.success("Account created — welcome to Promptive AI");
        reset();
        closeAuth();
      } else {
        toast.error(res.error || "Registration failed");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Login flow (no verification needed)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(email, password);
    if (res.ok) {
      toast.success("Welcome back!");
      reset();
      closeAuth();
    } else toast.error(res.error || "Login failed");
    setLoading(false);
  };

  if (!authModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="relative w-full max-w-sm z-10"
      >
        <div className="rounded-2xl border border-white/10 bg-[#eef5ff]/98 backdrop-blur-xl overflow-hidden shadow-2xl">
          <div
            className="h-[2px] w-full"
            style={{ background: "linear-gradient(90deg, #60a5fa, #2563eb, #3b82f6)" }}
          />

          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                {isRegister && verifyStep === "verify" && (
                  <button
                    onClick={() => setVerifyStep("form")}
                    className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/8 text-white/40 hover:text-white/70 mr-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                )}
                <img
                  src={beeLogo}
                  alt="Promptive logo"
                  className="w-8 h-8 object-contain rounded-full shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <span className="text-[14px] font-bold text-white/90">Promptive AI</span>
              </div>
              <button
                onClick={handleClose}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/8 text-white/40 hover:text-white/70 transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Register — step 1: form */}
            {isRegister && verifyStep === "form" && (
              <>
                <h2 className="text-[20px] font-bold tracking-[-0.03em] text-white mb-1">
                  Create account
                </h2>
                <p className="text-[12.5px] text-white/40 mb-6">
                  Join and unlock the full power of AI.
                </p>
                <form onSubmit={handleRequestCode} className="space-y-3">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full h-10 pl-9 pr-3 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      required
                      className="w-full h-10 pl-9 pr-3 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                    <input
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      required
                      minLength={6}
                      className="w-full h-10 pl-9 pr-9 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                    >
                      {showPass ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <Button variant="primary" size="lg" loading={loading} className="w-full mt-2">
                    Send verification code
                  </Button>
                </form>
                <div className="mt-4 text-center">
                  <span className="text-[12px] text-white/35">Already have an account? </span>
                  <button
                    onClick={() => {
                      reset();
                      openAuth("login");
                    }}
                    className="text-[12px] text-violet-300 hover:text-[#1c3a63] font-medium transition-colors"
                  >
                    Sign in
                  </button>
                </div>
                <p className="mt-3 text-[11px] text-white/20 text-center">
                  By registering, you agree to our Terms of Service and Privacy Policy.
                </p>
              </>
            )}

            {/* Register — step 2: enter code */}
            {isRegister && verifyStep === "verify" && (
              <>
                <div className="flex flex-col items-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/6 border border-white/12 flex items-center justify-center mb-3">
                    <KeyRound className="w-5 h-5 text-white/60" />
                  </div>
                  <h2 className="text-[20px] font-bold tracking-[-0.03em] text-white mb-1">
                    Check your email
                  </h2>
                  <p className="text-[12.5px] text-white/40 text-center">
                    We sent a 6-digit code to
                    <br />
                    <span className="text-white/65 font-medium">{email}</span>
                  </p>
                </div>
                <form onSubmit={handleVerifyAndRegister} className="space-y-3">
                  <div className="relative">
                    <input
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="000000"
                      required
                      maxLength={6}
                      className="w-full h-14 text-center bg-white/4 border border-white/8 rounded-xl text-[28px] font-bold text-white tracking-[12px] placeholder-white/15 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all font-mono"
                    />
                  </div>
                  <Button
                    variant="primary"
                    size="lg"
                    loading={loading}
                    disabled={code.length < 6}
                    className="w-full"
                  >
                    Verify & Create Account
                  </Button>
                </form>
                <div className="mt-4 text-center">
                  <span className="text-[12px] text-white/35">Didn't receive it? </span>
                  <button
                    onClick={handleRequestCode}
                    className="text-[12px] text-violet-300 hover:text-[#1c3a63] font-medium transition-colors"
                    disabled={loading}
                  >
                    Resend code
                  </button>
                </div>
                <p className="mt-3 text-[11px] text-white/20 text-center">
                  Code expires in 10 minutes.
                </p>
              </>
            )}

            {/* Login */}
            {!isRegister && (
              <>
                <h2 className="text-[20px] font-bold tracking-[-0.03em] text-white mb-1">
                  Welcome back
                </h2>
                <p className="text-[12.5px] text-white/40 mb-6">
                  Continue building extraordinary websites.
                </p>
                <form onSubmit={handleLogin} className="space-y-3">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      required
                      className="w-full h-10 pl-9 pr-3 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                    <input
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      required
                      className="w-full h-10 pl-9 pr-9 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                    >
                      {showPass ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <Button variant="primary" size="lg" loading={loading} className="w-full mt-2">
                    Sign in
                  </Button>
                </form>
                <div className="mt-4 text-center">
                  <span className="text-[12px] text-white/35">Don't have an account? </span>
                  <button
                    onClick={() => {
                      reset();
                      openAuth("register");
                    }}
                    className="text-[12px] text-violet-300 hover:text-[#1c3a63] font-medium transition-colors"
                  >
                    Sign up free
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
