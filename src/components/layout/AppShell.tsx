"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { SplashScreen } from "@/components/ui/SplashScreen";
import { ClayBackdrop } from "@/components/ui/ClayBackdrop";
import { useUIStore } from "@/lib/store";
import { useAuthStore } from "@/lib/store/authStore";
import { usePathname } from "@/lib/nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const { init } = useAuthStore();
  const pathname = usePathname();

  // Initialize Supabase auth listener once
  useEffect(() => {
    const unsub = init();
    return unsub;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Register service worker for PWA
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  // On mobile: start with sidebar closed; on desktop: open by default
  useEffect(() => {
    if (window.innerWidth < 768) setSidebarOpen(false);
  }, [setSidebarOpen]);

  // Close drawer when navigating on mobile
  useEffect(() => {
    if (window.innerWidth < 768) setSidebarOpen(false);
  }, [pathname, setSidebarOpen]);

  const isMobileOpen = sidebarOpen;

  return (
    <div className="flex h-screen overflow-hidden bg-white text-zinc-900 relative">
      <SplashScreen />
      <ClayBackdrop />
      {/* Mobile backdrop overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden fixed inset-0 z-30 bg-black/65 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar container */}
      {/* Mobile: fixed overlay; Desktop: inline flex element that collapses */}
      <div
        className={[
          // Mobile: fixed drawer
          "fixed inset-y-0 left-0 z-40 md:relative md:z-auto",
          // Mobile show/hide via translate; desktop stays at translate-x-0 (md:translate-x-0 not needed since it's relative)
          "transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "md:transition-none",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          // Desktop: collapse width when sidebarOpen=false
          "md:overflow-hidden",
          sidebarOpen ? "md:w-[220px]" : "md:w-0",
          "md:transition-[width] md:duration-200 md:ease-[cubic-bezier(0.16,1,0.3,1)]",
        ].join(" ")}
      >
        <Sidebar />
      </div>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">{children}</main>
    </div>
  );
}
