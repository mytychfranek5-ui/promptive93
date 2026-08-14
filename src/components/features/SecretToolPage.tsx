"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, LockOpen, KeyRound, ShieldCheck, Loader2 } from "lucide-react";

/**
 * Change this value to set your PIN.
 * NOTE: this is an on-page gate only — anyone who inspects the bundle can read
 * the PIN. It keeps casual visitors out, it is not real security.
 */
const SECRET_PIN = "fm-webs-sonion";

export function SecretToolPage() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [secretContent, setSecretContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pin.trim() === SECRET_PIN) {
      setUnlocked(true);
      setError(false);
      setPin("");

      if (!secretContent) {
        setLoading(true);
        try {
          const res = await fetch("/522cde47f905221da14f784838e585e1.txt");
          if (res.ok) {
            const text = await res.text();
            if (text.trim().startsWith("<!DOCTYPE") || text.trim().startsWith("<html")) {
              setSecretContent("Could not load secret text content.");
            } else {
              setSecretContent(text);
            }
          } else {
            setSecretContent("Could not load secret text file.");
          }
        } catch {
          setSecretContent("Error fetching secret text file.");
        } finally {
          setLoading(false);
        }
      }
    } else {
      setError(true);
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
        style={{
          background: "linear-gradient(160deg,#ffffff 0%,#f2f4f8 45%,#e6eaf1 100%)",
          border: "1px solid rgba(255,255,255,0.8)",
          boxShadow:
            "inset 0 3px 0 rgba(255,255,255,0.9), inset 0 -14px 26px rgba(110,120,140,0.16), 0 22px 40px -20px rgba(70,80,100,0.5)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl"
            style={{
              background: "linear-gradient(150deg,#ffffff,#dfe4ec)",
              boxShadow:
                "inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -5px 10px rgba(110,120,140,0.25), 0 8px 16px -8px rgba(70,80,100,0.5)",
            }}
          >
            {unlocked ? (
              <LockOpen className="h-5 w-5 text-[#4b5566]" strokeWidth={2.3} />
            ) : (
              <Lock className="h-5 w-5 text-[#4b5566]" strokeWidth={2.3} />
            )}
          </div>
          <div>
            <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#232c3a]">Secret Tool</h1>
            <p className="text-[13px] text-[#6b7688]">
              {unlocked ? "Access unlocked" : "Enter the secret PIN to unlock"}
            </p>
          </div>
        </div>

        <div className="mt-6">
          {unlocked ? (
            <>
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-10 text-[14px] font-medium text-[#6b7688]">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading contents...
                </div>
              ) : (
                <pre
                  className="max-h-[60vh] overflow-auto whitespace-pre-wrap rounded-3xl p-5 text-[13px] leading-relaxed text-[#2b3444]"
                  style={{
                    background: "linear-gradient(160deg,#ffffff,#eef1f6)",
                    boxShadow:
                      "inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -8px 18px rgba(110,120,140,0.14)",
                  }}
                >
                  {secretContent}
                </pre>
              )}
              <button
                type="button"
                onClick={() => setUnlocked(false)}
                className="mt-4 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[13px] font-bold text-[#3a4354] transition-transform hover:scale-[1.03]"
                style={{
                  background: "linear-gradient(160deg,#ffffff,#e3e8f0)",
                  boxShadow:
                    "inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -8px 14px rgba(110,120,140,0.2), 0 10px 20px -12px rgba(70,80,100,0.6)",
                }}
              >
                <Lock className="h-4 w-4" /> Lock again
              </button>
            </>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b95a7]" />
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setError(false);
                  }}
                  maxLength={100}
                  autoComplete="off"
                  placeholder="Secret PIN"
                  aria-label="Secret PIN"
                  className="w-full rounded-2xl border-0 py-3 pl-11 pr-4 text-[14px] text-[#232c3a] outline-none placeholder:text-[#9aa4b5]"
                  style={{
                    background: "linear-gradient(160deg,#ffffff,#eff2f7)",
                    boxShadow:
                      "inset 0 2px 5px rgba(110,120,140,0.22), inset 0 -1px 0 rgba(255,255,255,0.9)",
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={!pin}
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-[13.5px] font-bold text-[#232c3a] transition-transform hover:scale-[1.03] disabled:opacity-50"
                style={{
                  background: "linear-gradient(160deg,#ffffff,#dfe4ec)",
                  boxShadow:
                    "inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -8px 14px rgba(110,120,140,0.22), 0 12px 22px -12px rgba(70,80,100,0.6)",
                }}
              >
                <ShieldCheck className="h-4 w-4" />
                Unlock
              </button>
            </form>
          )}

          {error && (
            <p className="mt-3 text-[12.5px] font-semibold text-rose-500">Incorrect PIN.</p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
