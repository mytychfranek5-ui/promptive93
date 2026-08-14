"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gamepad2,
  ChevronRight,
  ChevronLeft,
  Copy,
  Check,
  Sparkles,
  Lock,
  Crown,
  Zap,
  ArrowRight,
  RotateCcw,
  Download,
  BookOpen,
  Settings2,
  Users,
  Coins,
  LayoutDashboard,
  Map as MapIcon,
} from "lucide-react";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { useAuthStore, ROBLOX_PLAN_LIMITS } from "@/lib/store/authStore";
import {
  generateRobloxPrompt,
  INITIAL_ROBLOX_FORM,
  type RobloxFormData,
} from "@/lib/roblox-generator";
import { ClaudeCodeBrand, RobloxBrand } from "@/components/ui/BrandLogos";
import { useForgeBrief } from "@/lib/forge-brief";
import { notifyTaskComplete } from "@/lib/notifications";

// ─── Step definitions ─────────────────────────────────────────────────────────
const STEPS = [
  {
    icon: Gamepad2,
    tone: "blue" as const,
    title: "Game Identity",
    desc: "Name, genre, and core concept",
  },
  {
    icon: BookOpen,
    tone: "peach" as const,
    title: "Story & World",
    desc: "Lore, plot, factions, characters",
  },
  {
    icon: Settings2,
    tone: "plain" as const,
    title: "Gameplay Mechanics",
    desc: "Core loop, abilities, progression",
  },
  {
    icon: Users,
    tone: "mint" as const,
    title: "Audience & Multiplayer",
    desc: "Who plays and how many",
  },
  {
    icon: Coins,
    tone: "lemon" as const,
    title: "Monetization",
    desc: "Passes, products, currency",
  },
  {
    icon: LayoutDashboard,
    tone: "lilac" as const,
    title: "GUI & Visual Design",
    desc: "HUD, menus, UI style",
  },
  {
    icon: MapIcon,
    tone: "mint" as const,
    title: "Map & World Design",
    desc: "Setting, locations, atmosphere",
  },
  {
    icon: Zap,
    tone: "blue" as const,
    title: "Technical Details",
    desc: "Mobile, anti-cheat, services",
  },
];

// ─── Multi-select options ─────────────────────────────────────────────────────
const GAME_MODES = [
  "Solo",
  "Co-op",
  "PvP",
  "Team vs Team",
  "Battle Royale",
  "Story Mode",
  "Competitive",
  "Sandbox",
  "Free Roam",
];
const MECHANICS = [
  "Inventory",
  "Crafting",
  "Trading",
  "Pets",
  "Quests/Missions",
  "Leaderboards",
  "Mini-games",
  "Shop",
  "Building",
  "Dungeons",
  "Farming",
  "Racing",
  "Fishing",
  "Stealth",
  "Base Building",
];
const HUD_ELEMENTS = [
  "Health bar",
  "Stamina bar",
  "XP bar",
  "Minimap",
  "Inventory hotbar",
  "Currency display",
  "Quest tracker",
  "Leaderboard",
  "Ability cooldowns",
  "Notifications",
  "Timer",
  "Team scores",
];
const WEATHER = [
  "Day/Night cycle",
  "Rain",
  "Snow",
  "Fog",
  "Storms",
  "Dynamic weather",
  "Seasonal changes",
  "Wind effects",
];
const SERVICES = [
  "DataStore",
  "MessagingService",
  "TeleportService",
  "ProximityPrompts",
  "CustomCharacter",
  "Pathfinding NPC AI",
  "VFX/Particles",
  "Custom Animations",
  "TextChatService",
  "SoundService",
  "BadgesService",
  "GroupService",
];

// ─── Reusable field components ────────────────────────────────────────────────
function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div>
        <label className="text-[12.5px] font-semibold text-white/70">{label}</label>
        {hint && <span className="ml-2 text-[11px] text-white/30">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

const inputClass =
  "w-full bg-[linear-gradient(160deg,#f3f9ff,#e9f3ff)] border border-violet-300/15 rounded-2xl px-4 py-3 text-[13px] text-white/90 placeholder:text-white/30 focus:outline-none focus:border-violet-300/45 focus:shadow-[inset_0_3px_8px_rgba(88,132,190,0.55),0_0_0_4px_rgba(59,130,246,0.18)] shadow-[inset_0_3px_8px_rgba(88,132,190,0.55),inset_0_-1px_0_rgba(255,255,255,0.04)] transition-all resize-none";

function Pills({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onToggle(opt)}
          className={cn(
            "px-3 py-1.5 rounded-full text-[12px] border transition-all",
            selected.includes(opt)
              ? "bg-white/12 border-white/35 text-white font-medium"
              : "bg-white/4 border-white/10 text-white/45 hover:border-white/25 hover:text-white/65",
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

// ─── Plan gate overlay ────────────────────────────────────────────────────────
function PlanGateOverlay() {
  const { openAuth, openPlanGate, currentUser } = useAuthStore();
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header
        title={
          <span className="flex items-center gap-1.5">
            New <RobloxBrand light className="text-[13px]" /> Game
          </span>
        }
        subtitle="Tools"
      />
      <div className="flex-1 overflow-y-auto flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-black border border-white/20 flex items-center justify-center mx-auto mb-5 shadow-[0_0_30px_rgba(255,255,255,0.08)]">
            <Lock className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-[22px] font-black text-white tracking-[-0.03em] mb-2">
            Pro & Max Feature
          </h2>
          <p className="text-[13px] text-white/45 mb-6 leading-relaxed">
            The New Roblox Game generator is available on{" "}
            <strong className="text-white/70">Pro</strong> (10 prompts/mo) and{" "}
            <strong className="text-white/70">Max</strong> (30 prompts/mo) plans.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              {
                label: "Pro",
                price: "39.99 PLN/mo",
                limit: "10 games/mo",
                icon: Zap,
                gradient: "from-violet-400 to-violet-600",
              },
              {
                label: "Max",
                price: "79.99 PLN/mo",
                limit: "30 games/mo",
                icon: Crown,
                gradient: "from-amber-400 to-pink-500",
              },
            ].map((plan) => (
              <div key={plan.label} className="rounded-xl border border-white/8 bg-white/3 p-4">
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-2`}
                >
                  <plan.icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-[13px] font-bold text-white mb-0.5">{plan.label}</div>
                <div className="text-[11px] text-white/40">{plan.price}</div>
                <div className="text-[11px] text-white/55 mt-1">{plan.limit}</div>
              </div>
            ))}
          </div>
          {currentUser ? (
            <Button variant="gradient" size="lg" className="w-full" onClick={openPlanGate}>
              Upgrade Plan <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={() => openAuth("register")}
            >
              Create account to get started <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function RobloxPage() {
  const { currentUser, canGenerateRoblox, getRobloxRemaining, consumeRobloxPrompt, openPlanGate } =
    useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<RobloxFormData>(INITIAL_ROBLOX_FORM);
  const [generated, setGenerated] = useState("");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [direction, setDirection] = useState(1);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  // Pre-fill from a Forge chat brief. Only string keys on the form object
  // that actually exist get applied — anything else is ignored.
  useForgeBrief<Record<string, unknown>>("roblox", (payload) => {
    setForm((f) => {
      const patch: Partial<RobloxFormData> = {};
      for (const k of Object.keys(payload) as (keyof RobloxFormData)[]) {
        if (!(k in f)) continue;
        const v = payload[k];
        if (typeof v === "string" && v) (patch as Record<string, unknown>)[k] = v;
      }
      return Object.keys(patch).length ? { ...f, ...patch } : f;
    });
  });

  const plan = currentUser?.plan ?? "free";
  const canUse = plan === "pro" || plan === "max";

  if (!canUse) return <PlanGateOverlay />;

  const remaining = mounted ? getRobloxRemaining() : "—";
  const limit = ROBLOX_PLAN_LIMITS[plan];

  // ─ Field helpers ────────────────────────────────────────────────────────────
  const set = <K extends keyof RobloxFormData>(key: K, value: RobloxFormData[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggle = (
    key: "gameModes" | "mechanics" | "hudElements" | "weatherFeatures" | "robloxServices",
    value: string,
  ) =>
    setForm((f) => {
      const arr = f[key] as string[];
      return {
        ...f,
        [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });

  // ─ Navigation ────────────────────────────────────────────────────────────────
  const next = () => {
    setDirection(1);
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  };
  const back = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  // ─ Generate ──────────────────────────────────────────────────────────────────
  const handleGenerate = () => {
    if (!canGenerateRoblox()) {
      openPlanGate();
      return;
    }
    setGenerating(true);
    setTimeout(() => {
      const prompt = generateRobloxPrompt(form);
      consumeRobloxPrompt();
      setGenerated(prompt);
      setGenerating(false);
      notifyTaskComplete({
        title: "Promptive AI: Roblox Prompt gotowy!",
        body: `Gra "${form.gameName || "Roblox Game"}" została pomyślnie wygenerowana.`,
        tag: "promptive-roblox-done",
      });
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, 800);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generated], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(form.gameName || "roblox-game").replace(/\s+/g, "-").toLowerCase()}-prompt.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setGenerated("");
    setStep(0);
    setForm(INITIAL_ROBLOX_FORM);
  };

  // ─ Step content ──────────────────────────────────────────────────────────────
  const stepContent = [
    // Step 1: Game Identity
    <div key={0} className="space-y-5">
      <Field label="Game Name" hint="required">
        <input
          className={inputClass}
          placeholder="e.g. Shadow Realms Online"
          value={form.gameName}
          onChange={(e) => set("gameName", e.target.value)}
        />
      </Field>
      <Field label="Genre" hint="required">
        <select
          className={inputClass}
          value={form.genre}
          onChange={(e) => set("genre", e.target.value)}
        >
          <option value="">Select genre...</option>
          {[
            "RPG / Adventure",
            "Simulator",
            "Tycoon",
            "FPS / Shooter",
            "Obby (Obstacle Course)",
            "Horror / Survival",
            "Battle Royale",
            "Sandbox",
            "Tower Defense",
            "Racing",
            "Fighting",
            "Social / Roleplay",
            "MMO",
            "Platformer",
            "Strategy",
          ].map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Game Description" hint="2–3 sentences">
        <textarea
          className={inputClass}
          rows={3}
          placeholder="Describe your game concept in 2–3 sentences..."
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </Field>
      <Field label="Core Objective" hint="what does the player DO?">
        <input
          className={inputClass}
          placeholder="e.g. Defeat the Shadow King and unlock all 7 realms"
          value={form.coreObjective}
          onChange={(e) => set("coreObjective", e.target.value)}
        />
      </Field>
      <Field label="Unique Selling Point" hint="what makes it special?">
        <input
          className={inputClass}
          placeholder="e.g. First Roblox game with full 3D spell-crafting system"
          value={form.uniqueFeature}
          onChange={(e) => set("uniqueFeature", e.target.value)}
        />
      </Field>
    </div>,

    // Step 2: Story & World
    <div key={1} className="space-y-5">
      <Field label="World / Universe Name">
        <input
          className={inputClass}
          placeholder="e.g. The Shattered Realm"
          value={form.worldName}
          onChange={(e) => set("worldName", e.target.value)}
        />
      </Field>
      <Field label="Detailed Lore & Backstory" hint="the more detail, the better the prompt">
        <textarea
          className={inputClass}
          rows={5}
          placeholder="Describe the history, origin, and lore of your game world in detail. Include how it came to be, what major events happened, what forces are at play..."
          value={form.lore}
          onChange={(e) => set("lore", e.target.value)}
        />
      </Field>
      <Field label="Main Story Arc" hint="what happens in the game's narrative?">
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. The player is a chosen warrior who wakes up after 1000 years of sleep. They must defeat 7 Shadow Lords who have taken over the world..."
          value={form.storyArc}
          onChange={(e) => set("storyArc", e.target.value)}
        />
      </Field>
      <Field label="Factions / Teams / Clans" hint="groups the player can join or fight">
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. The Order of Light (heroes), The Shadow Legion (enemies), The Neutral Merchants Guild..."
          value={form.factions}
          onChange={(e) => set("factions", e.target.value)}
        />
      </Field>
      <Field label="Key Characters & NPCs" hint="main characters, bosses, quest givers">
        <textarea
          className={inputClass}
          rows={4}
          placeholder="e.g. Elder Aldric — wise mentor who gives first quests. Lady Morwen — main villain, Shadow Queen. The Blacksmith Rulf — sells weapons, has side quests..."
          value={form.characters}
          onChange={(e) => set("characters", e.target.value)}
        />
      </Field>
    </div>,

    // Step 3: Gameplay Mechanics
    <div key={2} className="space-y-5">
      <Field label="Core Gameplay Loop" hint="what does the player do every session?">
        <textarea
          className={inputClass}
          rows={4}
          placeholder="e.g. Players spawn in the hub, pick up quests from NPCs, venture into dungeons, fight enemies, collect loot, return to sell/upgrade, then tackle harder dungeons..."
          value={form.coreLoop}
          onChange={(e) => set("coreLoop", e.target.value)}
        />
      </Field>
      <Field label="Player Abilities & Powers" hint="special skills, spells, moves">
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. Players have 4 ability slots: Fireball (ranged dmg), Shield Bash (stun), Dash (movement), Ultimate (charged AoE). Abilities unlock as player levels up..."
          value={form.abilities}
          onChange={(e) => set("abilities", e.target.value)}
        />
      </Field>
      <Field label="Progression System" hint="how do players grow stronger?">
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. XP-based leveling (1–100). Every 5 levels unlock new ability. Skill tree with 3 branches (Warrior, Mage, Rogue). Prestige system after level 100..."
          value={form.progression}
          onChange={(e) => set("progression", e.target.value)}
        />
      </Field>
      <Field label="Game Modes">
        <Pills
          options={GAME_MODES}
          selected={form.gameModes}
          onToggle={(v) => toggle("gameModes", v)}
        />
      </Field>
      <Field label="Special Mechanics" hint="select all that apply">
        <Pills
          options={MECHANICS}
          selected={form.mechanics}
          onToggle={(v) => toggle("mechanics", v)}
        />
      </Field>
      <Field label="Win / Lose Conditions">
        <input
          className={inputClass}
          placeholder="e.g. Win: defeat all Shadow Lords. Lose: HP reaches 0 → respawn at checkpoint"
          value={form.winCondition}
          onChange={(e) => set("winCondition", e.target.value)}
        />
      </Field>
      <Field label="Typical Session Length">
        <select
          className={inputClass}
          value={form.sessionLength}
          onChange={(e) => set("sessionLength", e.target.value)}
        >
          <option value="">Select session length...</option>
          {[
            "Under 5 minutes",
            "5–15 minutes",
            "15–30 minutes",
            "30–60 minutes",
            "1–2 hours",
            "Unlimited / persistent",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
    </div>,

    // Step 4: Audience & Multiplayer
    <div key={3} className="space-y-5">
      <Field label="Target Age Group">
        <select
          className={inputClass}
          value={form.ageGroup}
          onChange={(e) => set("ageGroup", e.target.value)}
        >
          <option value="">Select age group...</option>
          {[
            "7–10 years (children)",
            "11–13 years (tweens)",
            "13–17 years (teens)",
            "17+ years (young adults)",
            "All ages",
          ].map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Player Skill Level">
        <select
          className={inputClass}
          value={form.experienceLevel}
          onChange={(e) => set("experienceLevel", e.target.value)}
        >
          <option value="">Select skill level...</option>
          {[
            "Casual (easy, pick-up-and-play)",
            "Mid-core (some challenge, progression)",
            "Hardcore (competitive, high skill ceiling)",
          ].map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Maximum Players per Server">
        <select
          className={inputClass}
          value={form.maxPlayers}
          onChange={(e) => set("maxPlayers", e.target.value)}
        >
          <option value="">Select player count...</option>
          {["4", "6", "8", "10", "16", "20", "30", "50", "100", "200"].map((n) => (
            <option key={n} value={n}>
              {n} players
            </option>
          ))}
        </select>
      </Field>
      <Field label="Multiplayer Type">
        <select
          className={inputClass}
          value={form.multiplayerType}
          onChange={(e) => set("multiplayerType", e.target.value)}
        >
          <option value="">Select type...</option>
          {[
            "Solo only (single player)",
            "Co-op focused",
            "PvP competitive",
            "Mixed (PvP + PvE)",
            "MMO-style (open world co-op)",
          ].map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Games That Inspired This" hint="Roblox games or other games">
        <input
          className={inputClass}
          placeholder="e.g. Blox Fruits, World of Warcraft, The Skyblock — I love the progression and combat feel"
          value={form.inspirations}
          onChange={(e) => set("inspirations", e.target.value)}
        />
      </Field>
    </div>,

    // Step 5: Monetization
    <div key={4} className="space-y-5">
      <Field label="In-Game Currency Name">
        <input
          className={inputClass}
          placeholder="e.g. Crystals, Gold, Gems, Coins, Orbs"
          value={form.currencyName}
          onChange={(e) => set("currencyName", e.target.value)}
        />
      </Field>
      <Field
        label="Developer Products"
        hint="one per line — Name: description (can be bought multiple times)"
      >
        <textarea
          className={inputClass}
          rows={5}
          placeholder={`x500 Crystals: Instantly get 500 Crystals\nx1000 Crystals: Instantly get 1000 Crystals\n2× XP Boost (1hr): Double XP for 60 minutes\nInstant Level Up: Gain 1 free level immediately\nInventory Expansion: +10 inventory slots permanently`}
          value={form.developerProducts}
          onChange={(e) => set("developerProducts", e.target.value)}
        />
      </Field>
      <Field
        label="Game Passes"
        hint="one per line — Name: description (one-time permanent purchase)"
      >
        <textarea
          className={inputClass}
          rows={5}
          placeholder={`VIP Pass: Access to VIP-only area, gold name tag, 2× currency from all sources\nDouble XP Pass: Permanently earn 2× experience from all activities\nExtra Character Slots: Unlock 3 additional character save slots\nPet Master Pass: Unlock all rare pets in the collection\nAuto-Farm Pass: Automatically collect resources while AFK`}
          value={form.gamePasses}
          onChange={(e) => set("gamePasses", e.target.value)}
        />
      </Field>
      <Field
        label="Free vs. Paid Content Split"
        hint="what do free players get? what's behind paywall?"
      >
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. Free players get access to all 7 realms, standard XP rate, 20 inventory slots. Paid features are cosmetic (pets, skins) plus QoL boosts (2× XP, more slots). No pay-to-win."
          value={form.freeVsPremium}
          onChange={(e) => set("freeVsPremium", e.target.value)}
        />
      </Field>
      <Field label="Roblox Premium Member Perks">
        <input
          className={inputClass}
          placeholder="e.g. +15% currency bonus, exclusive Premium-only cosmetic per month, early access to new realms"
          value={form.premiumPerks}
          onChange={(e) => set("premiumPerks", e.target.value)}
        />
      </Field>
    </div>,

    // Step 6: GUI & Visual Design
    <div key={5} className="space-y-5">
      <Field label="UI Style">
        <select
          className={inputClass}
          value={form.uiStyle}
          onChange={(e) => set("uiStyle", e.target.value)}
        >
          <option value="">Select style...</option>
          {[
            "Minimalist & Clean",
            "Detailed & Rich (many UI elements)",
            "Cartoon / Fun & Colorful",
            "Dark & Gritty",
            "Sci-fi / Futuristic",
            "Fantasy / Magical",
            "Retro / Pixel Art",
            "Modern Flat Design",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Primary Color Theme" hint="describe colors or name a palette">
        <input
          className={inputClass}
          placeholder="e.g. Deep purple and gold, or dark navy with cyan neon accents, or warm orange and brown earth tones"
          value={form.colorTheme}
          onChange={(e) => set("colorTheme", e.target.value)}
        />
      </Field>
      <Field label="HUD Elements" hint="select all you want in the game UI">
        <Pills
          options={HUD_ELEMENTS}
          selected={form.hudElements}
          onToggle={(v) => toggle("hudElements", v)}
        />
      </Field>
      <Field label="Menu & Screen Design" hint="main menu, pause menu, respawn screen">
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. Main menu shows a cinematic panorama of the game world. Floating menu cards with glass-morphism effect. Animated logo at top. Buttons: Play, Character, Settings, Credits."
          value={form.menuDesign}
          onChange={(e) => set("menuDesign", e.target.value)}
        />
      </Field>
      <Field label="Special UI Features & Animations">
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. Ability icons shake and glow when ready. Currency counter animates with a number-roll effect. Level-up shows full-screen flash with particles. Damage numbers float and fade above enemies."
          value={form.specialUIFeatures}
          onChange={(e) => set("specialUIFeatures", e.target.value)}
        />
      </Field>
    </div>,

    // Step 7: Map & World Design
    <div key={6} className="space-y-5">
      <Field label="Map Size">
        <select
          className={inputClass}
          value={form.mapSize}
          onChange={(e) => set("mapSize", e.target.value)}
        >
          <option value="">Select size...</option>
          {[
            "Small / Arena (single room or small arena)",
            "Medium / Town (a few connected areas)",
            "Large / Open World (many zones, seamless)",
            "Massive / MMO Scale (multiple regions, fast travel)",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Primary Setting / Environment">
        <select
          className={inputClass}
          value={form.primarySetting}
          onChange={(e) => set("primarySetting", e.target.value)}
        >
          <option value="">Select setting...</option>
          {[
            "Fantasy / Medieval",
            "Sci-fi / Space",
            "Modern / City",
            "Historical",
            "Post-Apocalyptic",
            "Underwater / Ocean",
            "Tropical Island",
            "Arctic / Snow",
            "Desert / Wasteland",
            "Jungle / Rainforest",
            "Underground / Caves",
            "Volcanic / Lava",
            "Sky / Clouds / Floating Islands",
            "Horror / Cursed World",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Art Style">
        <select
          className={inputClass}
          value={form.artStyle}
          onChange={(e) => set("artStyle", e.target.value)}
        >
          <option value="">Select art style...</option>
          {[
            "Low Poly (simple, clean geometry)",
            "Semi-realistic",
            "Cartoon / Blocky (Roblox classic)",
            "Stylized / Abstract",
            "Hyper-realistic (max detail)",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field
        label="Key Locations & Areas"
        hint="describe each major area — one per line or paragraph"
      >
        <textarea
          className={inputClass}
          rows={6}
          placeholder={`e.g.\nShadow Citadel: The main villain's fortress. Dark stone walls, eternal night sky, rivers of lava. Final dungeon area.\nCrystal Forest: Starting area. Bioluminescent trees, gentle enemies, tutorial quests here.\nMarketplace Hub: Central social area. Shops, auction house, NPC merchants, player trading.\nThe Void Rift: End-game area. Floating platforms above infinite darkness. Hardest enemies.`}
          value={form.keyLocations}
          onChange={(e) => set("keyLocations", e.target.value)}
        />
      </Field>
      <Field label="Weather & Time Features">
        <Pills
          options={WEATHER}
          selected={form.weatherFeatures}
          onToggle={(v) => toggle("weatherFeatures", v)}
        />
      </Field>
      <Field
        label="Special Environmental Features"
        hint="secrets, Easter eggs, interactive elements"
      >
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. Hidden underground dungeon accessible by activating 3 ancient runes. Secret treasure room behind waterfall. Meteor shower event every 30 minutes drops rare loot."
          value={form.environmentalFeatures}
          onChange={(e) => set("environmentalFeatures", e.target.value)}
        />
      </Field>
      <Field label="Overall Mood / Atmosphere">
        <select
          className={inputClass}
          value={form.atmosphere}
          onChange={(e) => set("atmosphere", e.target.value)}
        >
          <option value="">Select atmosphere...</option>
          {[
            "Epic & Grand (heroic, cinematic)",
            "Cozy & Relaxing (casual, chill)",
            "Spooky & Horror (dark, tense)",
            "Action & Intense (fast-paced, adrenaline)",
            "Mysterious & Eerie",
            "Cheerful & Fun (bright, for kids)",
            "Dark & Serious",
            "Whimsical & Magical",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
    </div>,

    // Step 8: Technical Details
    <div key={7} className="space-y-5">
      <Field label="Mobile Support">
        <select
          className={inputClass}
          value={form.mobileSupport}
          onChange={(e) => set("mobileSupport", e.target.value)}
        >
          <option value="">Select support level...</option>
          {[
            "Required (must work perfectly on mobile)",
            "Preferred (should work well, minor compromises OK)",
            "Optional (PC/console priority, mobile secondary)",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Anti-Cheat Priority">
        <select
          className={inputClass}
          value={form.antiCheat}
          onChange={(e) => set("antiCheat", e.target.value)}
        >
          <option value="">Select priority...</option>
          {[
            "High — competitive PvP game, cheating ruins experience",
            "Medium — important but not critical",
            "Low — casual/creative game, less concern",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Performance Priority">
        <select
          className={inputClass}
          value={form.performancePriority}
          onChange={(e) => set("performancePriority", e.target.value)}
        >
          <option value="">Select priority...</option>
          {[
            "Performance first (60fps even on low-end devices)",
            "Balanced (quality + performance trade-off)",
            "Quality first (best visuals, high-end hardware)",
          ].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Roblox Services to Use" hint="select all you plan to use">
        <Pills
          options={SERVICES}
          selected={form.robloxServices}
          onToggle={(v) => toggle("robloxServices", v)}
        />
      </Field>
      <Field label="Additional Developer Notes" hint="anything else Claude should know">
        <textarea
          className={inputClass}
          rows={4}
          placeholder="e.g. This is my first Roblox game, please include extra comments explaining the code. The game should launch in early access first with just 2 realms. I already have a map partially built..."
          value={form.developerNotes}
          onChange={(e) => set("developerNotes", e.target.value)}
        />
      </Field>
    </div>,
  ];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <h1 className="sr-only">Roblox Studio AI Blueprint Generator</h1>
      <Header
        title="New Roblox Game"
        subtitle="Tools"
        actions={
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-white/30 hidden sm:block">
              {mounted ? `${remaining} / ${limit} prompts left` : "—"}
            </span>
            <div
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                mounted && Number(remaining) > 0 ? "bg-emerald-400" : "bg-red-400",
              )}
            />
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto">
        {!generated ? (
          <div className="max-w-2xl mx-auto px-4 py-6">
            {/* ── Banner ── */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl overflow-hidden border border-white/10 mb-6"
            >
              <div className="bg-black/40 px-5 py-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-black border border-white/20 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.06)]">
                  <Gamepad2 className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-white flex items-center gap-1.5">
                    New <RobloxBrand light className="text-[14px]" /> Game — Prompt Generator
                  </div>
                  <div className="text-[11.5px] text-white/40">
                    Answer questions → get a working <ClaudeCodeBrand className="text-[11px]" />{" "}
                    prompt for Roblox Studio
                  </div>
                </div>
                <div
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[10.5px] font-bold border flex-shrink-0",
                    plan === "max"
                      ? "text-amber-300 border-amber-500/30 bg-amber-500/10"
                      : "text-white border-white/25 bg-white/8",
                  )}
                >
                  {plan === "max" ? "MAX" : "PRO"}
                </div>
              </div>
            </motion.div>

            {/* Caption above the image card */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.02 }}
              className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-2 px-1"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.14em] text-amber-300/90">
                Did you know?
              </span>
              <span className="text-[12.5px] text-white/75 leading-snug">
                <em className="not-italic font-semibold text-white/95 underline decoration-white/40 underline-offset-4">
                  &quot;larp till you&apos;re larped&quot;
                </em>{" "}
                was built with <span className="font-semibold text-white/95">Promptive</span> —
                click the image to play
              </span>
            </motion.div>

            {/* ── Image-only clickable card ── */}
            <motion.a
              href="https://www.roblox.com/share?code=bb616b9b28e2e043ab3eaa8ffd80f307&type=ExperienceDetails&stamp=1785281766142"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="group relative block rounded-2xl overflow-hidden mb-6 border border-white/12 hover:border-white/30 transition-all aspect-[474/266]"
              aria-label="Play the Roblox game built with Promptive"
            >
              <img
                src="/roblox-bg.webp?v=3"
                alt=""
                className="absolute inset-0 w-full h-full object-contain bg-black transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {/* Faint hover tint so it clearly reads as a button */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.35) 100%)",
                }}
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[11.5px] font-semibold text-white/90 bg-black/45 backdrop-blur px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Play
                <ArrowRight className="w-3 h-3" />
              </div>
            </motion.a>

            {/* ── Progress bar ── */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-white/35">
                  Step {step + 1} of {STEPS.length} — {STEPS[step].title}
                </span>
                <span className="text-[11px] text-white/25">{STEPS[step].desc}</span>
              </div>
              <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white/60 rounded-full"
                  animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
              {/* Step dots */}
              <div className="flex items-center gap-1.5 mt-2.5">
                {STEPS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > step ? 1 : -1);
                      setStep(i);
                    }}
                    title={s.title}
                    className={cn(
                      "transition-all rounded-full",
                      i === step
                        ? "w-6 h-2 bg-white/70"
                        : i < step
                          ? "w-2 h-2 bg-white/30 hover:bg-white/50"
                          : "w-2 h-2 bg-white/10 hover:bg-white/20",
                    )}
                  />
                ))}
              </div>
            </div>

            {/* ── Form card ── */}
            <div className="rounded-2xl border border-white/8 bg-white/2 overflow-hidden">
              <div className="px-5 pt-5 pb-1 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <ClayIcon icon={STEPS[step].icon} tone={STEPS[step].tone} size="sm" />
                  <span className="text-[15px] font-bold text-white tracking-[-0.02em]">
                    {STEPS[step].title}
                  </span>
                </div>
              </div>

              <div className="p-5 relative overflow-hidden" style={{ minHeight: 340 }}>
                <AnimatePresence custom={direction} mode="wait">
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    {stepContent[step]}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* ── Navigation ── */}
              <div className="px-5 pb-5 flex items-center gap-3">
                <Button
                  variant="secondary"
                  size="md"
                  icon={<ChevronLeft className="w-4 h-4" />}
                  disabled={step === 0}
                  onClick={back}
                >
                  Back
                </Button>

                <div className="flex-1" />

                {step < STEPS.length - 1 ? (
                  <Button
                    variant="gradient"
                    size="md"
                    iconRight={<ChevronRight className="w-4 h-4" />}
                    onClick={next}
                    disabled={step === 0 && !form.gameName.trim()}
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    size="md"
                    loading={generating}
                    disabled={!canGenerateRoblox() || !form.gameName.trim()}
                    onClick={handleGenerate}
                    className="bg-black hover:bg-white/8 text-white border border-white/20 font-semibold"
                    icon={<Sparkles className="w-4 h-4" />}
                  >
                    {generating ? "Generating…" : "Generate Prompt"}
                  </Button>
                )}
              </div>
            </div>

            {/* Usage warning */}
            {mounted && Number(remaining) === 0 && (
              <div className="mt-4 p-3 rounded-xl border border-amber-500/20 bg-amber-500/8 text-[12px] text-amber-300 text-center">
                You&apos;ve used all your Roblox prompts for this month. Upgrade to get more.
              </div>
            )}
          </div>
        ) : (
          // ── Result ──────────────────────────────────────────────────────────
          <div className="max-w-3xl mx-auto px-4 py-6" ref={resultRef}>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              {/* Result header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-black border border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                  <Gamepad2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[16px] font-bold text-white">
                    {form.gameName || "Game"} — Prompt Ready
                  </div>
                  <div className="text-[12px] text-white/35 flex items-center gap-1 flex-wrap">
                    Copy into <ClaudeCodeBrand className="text-[11px]" />, open in Roblox Studio
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={<Download className="w-3.5 h-3.5" />}
                    onClick={handleDownload}
                  >
                    .md
                  </Button>
                  <Button
                    variant={copied ? "secondary" : "gradient"}
                    size="sm"
                    icon={
                      copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )
                    }
                    onClick={handleCopy}
                    className={
                      copied
                        ? "border-emerald-500/30 text-emerald-300"
                        : "bg-black border border-white/20 text-white"
                    }
                  >
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                </div>
              </div>

              {/* Prompt box */}
              <div className="rounded-2xl border border-white/8 bg-[#eef5ff] overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <span className="text-[11px] text-white/25 ml-1">roblox-game-prompt.md</span>
                </div>
                <pre className="p-5 text-[12px] text-white/65 leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono max-h-[60vh] overflow-y-auto">
                  {generated}
                </pre>
              </div>

              {/* Tip */}
              <div className="mt-4 p-4 rounded-xl border border-blue-500/15 bg-blue-500/5">
                <div className="text-[12px] text-blue-300/80 font-semibold mb-1">
                  How to use this prompt
                </div>
                <div className="text-[11.5px] text-white/35 space-y-1">
                  <div>1. Open Roblox Studio and create a new place</div>
                  <div className="flex items-center gap-1 flex-wrap">
                    2. Open <ClaudeCodeBrand className="text-[11px]" />
                  </div>
                  <div>3. Paste this entire prompt as your first message</div>
                  <div>4. Claude will build the project structure and all scripts step by step</div>
                  <div>5. Replace placeholder IDs with real ones from the Creator Dashboard</div>
                </div>
              </div>

              <Button
                variant="secondary"
                size="md"
                icon={<RotateCcw className="w-3.5 h-3.5" />}
                onClick={reset}
                className="mt-5"
              >
                Generate another game
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
