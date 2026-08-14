"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Database,
  Palette,
  Globe,
  Bell,
  Volume2,
  VolumeX,
  Upload,
  Trash2,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Lock,
  LogIn,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { useHistoryStore, usePreferencesStore, type Preferences } from "@/lib/store";
import { useAuthStore, PLAN_NAMES } from "@/lib/store/authStore";
import {
  isNotificationSupported,
  getNotificationPermission,
  requestNotificationPermission,
  notifyTaskComplete,
  playNotificationChime,
  type NotificationPermissionState,
} from "@/lib/notifications";
import toast from "react-hot-toast";
import beeLogo from "@/assets/images/bee_logo_1786551799702.jpg";

type SelectField = {
  kind: "select";
  key: keyof Preferences;
  label: string;
  desc: string;
  options: { value: string | number; label: string }[];
  numeric?: boolean;
};
type RangeField = {
  kind: "range";
  key: keyof Preferences;
  label: string;
  desc: string;
  min: number;
  max: number;
};
type InfoField = { kind: "info"; label: string; desc: string; value: string };
type Field = SelectField | RangeField | InfoField;

const SECTIONS: { icon: typeof Zap; title: string; description: string; fields: Field[] }[] = [
  {
    icon: Zap,
    title: "AI Configuration",
    description: "Configure the AI model and generation settings",
    fields: [
      {
        kind: "info",
        label: "Default Model",
        desc: "Multi-agent prompt synthesis",
        value: "Built-in Agent System",
      },
      {
        kind: "select",
        key: "maxOutputWords",
        label: "Max Output Length",
        desc: "Maximum prompt word count",
        numeric: true,
        options: [
          { value: 8000, label: "8,000 words" },
          { value: 12000, label: "12,000 words" },
          { value: 15000, label: "15,000 words" },
          { value: 20000, label: "20,000 words" },
        ],
      },
      {
        kind: "select",
        key: "qualityLevel",
        label: "Default Quality Level",
        desc: "Balance between speed and quality",
        options: [
          { value: "Draft", label: "Draft" },
          { value: "Standard", label: "Standard" },
          { value: "High", label: "High" },
          { value: "Ultra", label: "Ultra" },
        ],
      },
    ],
  },
  {
    icon: Palette,
    title: "Default Style",
    description: "Set your preferred default style preset",
    fields: [
      {
        kind: "select",
        key: "defaultPreset",
        label: "Default Preset",
        desc: "Applied to new projects",
        options: [
          { value: "startup", label: "Startup" },
          { value: "saas", label: "SaaS" },
          { value: "agency", label: "Agency" },
          { value: "ecommerce", label: "E-commerce" },
          { value: "portfolio", label: "Portfolio" },
          { value: "editorial", label: "Editorial" },
          { value: "playful", label: "Playful" },
        ],
      },
      {
        kind: "select",
        key: "defaultFramework",
        label: "Default Framework",
        desc: "Default technology choice",
        options: [
          { value: "google-ai-studio", label: "Google AI Studio" },
          { value: "nextjs", label: "Next.js" },
          { value: "react", label: "React" },
          { value: "vue", label: "Vue" },
          { value: "svelte", label: "Svelte" },
          { value: "astro", label: "Astro" },
          { value: "html", label: "HTML / CSS" },
        ],
      },
      {
        kind: "range",
        key: "defaultAnimationLevel",
        label: "Default Animation Level",
        desc: "How much motion new projects start with",
        min: 0,
        max: 5,
      },
    ],
  },
  {
    icon: Database,
    title: "Data & Storage",
    description: "Manage your local data and project history",
    fields: [
      {
        kind: "info",
        label: "Storage Location",
        desc: "All data stored locally",
        value: "Local Browser",
      },
      {
        kind: "select",
        key: "maxHistoryItems",
        label: "Max History Items",
        desc: "Older items auto-deleted",
        numeric: true,
        options: [
          { value: 50, label: "50 projects" },
          { value: 100, label: "100 projects" },
          { value: 200, label: "200 projects" },
          { value: 500, label: "500 projects" },
        ],
      },
    ],
  },
  {
    icon: Globe,
    title: "Localization",
    description: "Language and regional preferences",
    fields: [
      {
        kind: "select",
        key: "interfaceLanguage",
        label: "Interface Language",
        desc: "App interface language",
        options: [
          { value: "English", label: "English" },
          { value: "Polski", label: "Polski" },
        ],
      },
      {
        kind: "select",
        key: "contentLanguage",
        label: "Default Content Language",
        desc: "Generated prompt language",
        options: [
          { value: "English (US)", label: "English (US)" },
          { value: "English (UK)", label: "English (UK)" },
          { value: "Polski", label: "Polski" },
          { value: "Español", label: "Español" },
          { value: "Deutsch", label: "Deutsch" },
          { value: "Français", label: "Français" },
        ],
      },
    ],
  },
];

const selectClass =
  "bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-900 px-3 py-1.5 outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 transition-all cursor-pointer hover:border-zinc-300 min-w-[160px] shadow-2xs";

export function SettingsPageComponent() {
  const { projects } = useHistoryStore();
  const prefs = usePreferencesStore();
  const { currentUser, setAvatarUrl, openAuth } = useAuthStore();

  const [permState, setPermState] = useState<NotificationPermissionState>("default");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPermState(getNotificationPermission());
  }, []);

  const handleRequestPermission = async () => {
    const res = await requestNotificationPermission();
    setPermState(res);
    if (res === "granted") {
      toast.success("Browser notifications enabled!");
      playNotificationChime();
    } else if (res === "denied") {
      toast.error("Notifications were blocked in your browser settings.");
    }
  };

  const handleTestNotification = () => {
    notifyTaskComplete({
      title: "Promptive AI: Test Alert",
      body: "Your background notification system is active and ready!",
      tag: "test-notification",
      forceSound: true,
    });
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!currentUser) {
      toast.error("Please sign in to set your custom profile photo.");
      return;
    }

    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG, JPG, WebP)");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Resize and compress to reasonable size for snappy storage
        const canvas = document.createElement("canvas");
        const maxDim = 256;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
          setAvatarUrl(dataUrl);
          toast.success("Profile picture updated!");
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    toast.success("Profile picture removed");
  };

  const clearHistory = () => {
    if (confirm("Are you sure? This will delete all your projects permanently.")) {
      useHistoryStore.setState({ projects: [] });
      toast.success("History cleared");
    }
  };

  const resetPrefs = () => {
    prefs.resetPreferences();
    toast.success("Settings reset to defaults");
  };

  const currentAvatar = currentUser?.avatarUrl;
  const userName = currentUser?.name || "Guest Account";
  const userPlan = currentUser ? PLAN_NAMES[currentUser.plan] : "Free / Guest";

  return (
    <div className="flex flex-col h-full overflow-hidden bg-zinc-50/50 text-zinc-900">
      <Header title="Settings" />

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-8 max-w-3xl mx-auto space-y-6">
          <div className="flex items-end justify-between gap-4 pt-1 sm:pt-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-1">Settings</h2>
              <p className="text-xs text-zinc-500">
                Configure your account profile, background notifications, and generation
                preferences.
              </p>
            </div>
            <button
              type="button"
              onClick={resetPrefs}
              className="text-xs font-semibold text-zinc-700 bg-white hover:bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-lg transition-colors shadow-2xs cursor-pointer"
            >
              Reset defaults
            </button>
          </div>

          {/* ── User Profile & Avatar Section ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-zinc-200 bg-white shadow-xs overflow-hidden"
          >
            <div className="p-4 border-b border-zinc-100 bg-zinc-50/60">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-700">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900">Account Profile</div>
                  <div className="text-xs text-zinc-500">
                    Manage your avatar, identity, and subscription tier
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                {currentUser ? (
                  <div className="relative group">
                    {currentAvatar ? (
                      <img
                        src={currentAvatar}
                        alt={userName}
                        className="w-16 h-16 rounded-full object-cover border-2 border-zinc-200 shadow-sm"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-zinc-900 text-amber-300 font-black text-xl flex items-center justify-center border-2 border-zinc-800 shadow-sm">
                        {userName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                      title="Change photo"
                    >
                      <Upload className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-zinc-100 text-zinc-600 font-bold text-xl flex items-center justify-center border-2 border-zinc-200 shadow-sm">
                      G
                    </div>
                    <div
                      className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-zinc-800 text-white flex items-center justify-center border-2 border-white shadow-xs"
                      title="Sign in required for custom avatar"
                    >
                      <Lock className="w-3 h-3 text-zinc-300" />
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-zinc-900">{userName}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 text-zinc-800 border border-zinc-200">
                      {userPlan}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {currentUser?.email || "Guest Mode (Local)"}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    {currentUser
                      ? "Upload a custom profile picture (PNG, JPG, WebP)"
                      : "Sign in to customize your profile photo & sync your projects"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                {currentUser ? (
                  <>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleAvatarFileChange}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 !text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-white" />
                      <span className="text-white">Upload Photo</span>
                    </button>
                    {currentAvatar && (
                      <button
                        type="button"
                        onClick={handleRemoveAvatar}
                        className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-100 text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
                        title="Remove avatar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => openAuth("login")}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 !text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5 text-white" />
                    <span className="text-white">Sign in to set avatar</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* ── Background & Browser Notifications Section ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.3 }}
            className="rounded-2xl border border-zinc-200 bg-white shadow-xs overflow-hidden"
          >
            <div className="p-4 border-b border-zinc-100 bg-zinc-50/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-700">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900">Browser & Background Alerts</div>
                  <div className="text-xs text-zinc-500">
                    Get alerted when web generation or AI tasks finish while playing or on other
                    tabs
                  </div>
                </div>
              </div>

              {/* Status badge in neutral theme */}
              <div>
                {permState === "granted" ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-100 text-zinc-800 border border-zinc-200">
                    <CheckCircle2 className="w-3 h-3 text-zinc-700" />
                    Permission Active
                  </span>
                ) : permState === "denied" ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-100 text-zinc-700 border border-zinc-200">
                    <AlertCircle className="w-3 h-3 text-zinc-600" />
                    Blocked by Browser
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zinc-100 text-zinc-700 border border-zinc-200">
                    <Bell className="w-3 h-3 text-zinc-600" />
                    Permission Needed
                  </span>
                )}
              </div>
            </div>

            <div className="divide-y divide-zinc-100">
              {/* Row 1: Enable notifications */}
              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-zinc-800">
                    Enable Web Push & OS Notifications
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    Sends an OS notification with sound as soon as your generation or AI chat
                    response is finished
                  </div>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  {permState !== "granted" && isNotificationSupported() && (
                    <button
                      type="button"
                      onClick={handleRequestPermission}
                      className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 !text-white text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
                    >
                      <span className="text-white">Allow Permissions</span>
                    </button>
                  )}
                  <input
                    type="checkbox"
                    checked={prefs.browserNotificationsEnabled}
                    onChange={(e) => {
                      prefs.setPreference("browserNotificationsEnabled", e.target.checked);
                      if (e.target.checked && permState !== "granted") {
                        handleRequestPermission();
                      }
                    }}
                    className="w-4 h-4 accent-zinc-900 rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Row 2: Sound Chime */}
              <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-zinc-800 flex items-center gap-1.5">
                    {prefs.notificationSoundEnabled ? (
                      <Volume2 className="w-3.5 h-3.5 text-zinc-600" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                    )}
                    <span>Audio Alert Chime</span>
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    Plays a crisp melodic tone when tasks complete
                  </div>
                </div>
                <div className="shrink-0">
                  <input
                    type="checkbox"
                    checked={prefs.notificationSoundEnabled}
                    onChange={(e) => {
                      prefs.setPreference("notificationSoundEnabled", e.target.checked);
                      if (e.target.checked) playNotificationChime();
                    }}
                    className="w-4 h-4 accent-zinc-900 rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Row 3: Test notification button */}
              <div className="flex items-center justify-between gap-4 px-4 py-3 bg-zinc-50/40">
                <div className="text-[11px] text-zinc-500">
                  Test your notification sound and system popup:
                </div>
                <button
                  type="button"
                  onClick={handleTestNotification}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-800 text-xs font-semibold transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
                >
                  <Bell className="w-3.5 h-3.5 text-zinc-700" />
                  <span>Send Test Notification</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* ── Standard Setting Sections ── */}
          {SECTIONS.map((section, si) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + si * 0.05, duration: 0.3 }}
                className="rounded-2xl border border-zinc-200 bg-white shadow-xs overflow-hidden"
              >
                <div className="p-4 border-b border-zinc-100 bg-zinc-50/60">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200/80 flex items-center justify-center text-zinc-700">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-zinc-900">{section.title}</div>
                      <div className="text-xs text-zinc-500">{section.description}</div>
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-zinc-100">
                  {section.fields.map((field) => (
                    <div
                      key={field.label}
                      className="flex items-center justify-between gap-4 px-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-zinc-800">{field.label}</div>
                        <div className="text-[11px] text-zinc-500">{field.desc}</div>
                      </div>
                      <div className="shrink-0">
                        {field.kind === "info" && (
                          <span className="text-xs font-semibold text-zinc-700 bg-zinc-100 px-2.5 py-1 rounded-md border border-zinc-200/70">
                            {field.value}
                          </span>
                        )}
                        {field.kind === "select" && (
                          <select
                            className={selectClass}
                            value={String(prefs[field.key])}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const val = field.numeric ? Number(raw) : raw;
                              usePreferencesStore.getState().setPreference(field.key, val as never);
                            }}
                          >
                            {field.options.map((o) => (
                              <option
                                key={o.value}
                                value={String(o.value)}
                                className="bg-white text-zinc-900"
                              >
                                {o.label}
                              </option>
                            ))}
                          </select>
                        )}
                        {field.kind === "range" && (
                          <div className="flex items-center gap-2.5">
                            <input
                              type="range"
                              min={field.min}
                              max={field.max}
                              step={1}
                              value={Number(prefs[field.key])}
                              onChange={(e) =>
                                usePreferencesStore
                                  .getState()
                                  .setPreference(field.key, Number(e.target.value) as never)
                              }
                              className="accent-zinc-900 bg-zinc-200 h-1.5 rounded-lg w-32 cursor-pointer"
                            />
                            <span className="text-xs text-zinc-700 font-mono font-semibold tabular-nums w-8 text-right">
                              {Number(prefs[field.key])}/{field.max}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {/* Danger zone */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.3 }}
            className="rounded-2xl border border-red-200 bg-red-50/30 shadow-xs overflow-hidden"
          >
            <div className="p-4 border-b border-red-100 bg-red-50/60 flex items-center justify-between">
              <div className="text-xs font-bold text-red-700 uppercase tracking-wider">
                Danger Zone
              </div>
              <div className="text-[11px] text-red-500 font-medium">Irreversible actions</div>
            </div>
            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-zinc-800">Clear all history</div>
                <div className="text-[11px] text-zinc-500">
                  Delete all {projects.length} saved projects permanently
                </div>
              </div>
              <button
                type="button"
                onClick={clearHistory}
                disabled={projects.length === 0}
                className="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors shadow-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Clear History
              </button>
            </div>
          </motion.div>

          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.3 }}
            className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={beeLogo}
                alt="Promptive logo"
                className="w-8 h-8 rounded-lg object-contain shadow-2xs border border-zinc-200/60"
              />
              <div>
                <div className="text-xs font-bold text-zinc-900">Promptive AI</div>
                <div className="text-[11px] text-zinc-500">
                  Version 1.0.0 — Multi-Agent Prompt Studio
                </div>
              </div>
            </div>
            <div className="text-xs text-zinc-500 font-medium">Built in Poland</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
