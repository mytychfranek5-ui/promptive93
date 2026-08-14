"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/lib/nav";
import beeLogo from "@/assets/images/bee_logo_1786551799702.jpg";
import {
  Sparkles,
  ArrowUp,
  ExternalLink,
  Plus,
  Copy,
  Check,
  X,
  Laptop,
  Tablet,
  Smartphone,
  Code,
  Wand2,
  Download,
  Maximize2,
  RotateCw,
  Sliders,
  ChevronDown,
  Paperclip,
  FolderArchive,
  Crown,
  Zap,
  Rocket,
  Reply,
} from "lucide-react";
import { useAuthStore, PLAN_NAMES } from "@/lib/store/authStore";
import { useChatStore } from "@/lib/store/chatStore";
import { notifyTaskComplete } from "@/lib/notifications";

// An image or document the user attached to a message. `data` is raw base64 (no data: prefix)
// sent to Gemini; `dataUrl` is the full data URL used for the on-screen thumbnail.
type Attachment = { dataUrl: string; mimeType: string; data: string; name?: string };

const MAX_IMAGES = 4;

// Read a file, downscale images or attach raw file bytes for ZIP archives and other files
async function fileToAttachment(file: File): Promise<Attachment | null> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(new Error("read failed"));
    r.readAsDataURL(file);
  });
  if (file.type.startsWith("image/")) {
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => reject(new Error("decode failed"));
        im.src = dataUrl;
      });
      const maxDim = 1280;
      let { width, height } = img;
      if (Math.max(width, height) > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("no ctx");
      ctx.drawImage(img, 0, 0, width, height);
      const outUrl = canvas.toDataURL("image/jpeg", 0.85);
      return {
        dataUrl: outUrl,
        mimeType: "image/jpeg",
        data: outUrl.split(",")[1] ?? "",
        name: file.name,
      };
    } catch {
      // Fallback to raw file
    }
  }
  return {
    dataUrl,
    mimeType:
      file.type || (file.name.endsWith(".zip") ? "application/zip" : "application/octet-stream"),
    data: dataUrl.split(",")[1] ?? "",
    name: file.name,
  };
}

type Msg = {
  role: "user" | "assistant";
  content: string;
  images?: Attachment[];
  replyTo?: {
    role: "user" | "assistant";
    content: string;
  } | null;
  action?: {
    tool: string;
    label: string;
    href: string;
    external?: boolean;
    payload?: Record<string, unknown>;
  } | null;
  siteBuild?: {
    settings: Record<string, unknown>;
  } | null;
};

// Session storage key that tool pages read on mount to pre-fill their forms.
const FORGE_BRIEF_KEY = "forge-brief";
function stashBrief(tool: string, payload?: Record<string, unknown>) {
  if (!payload) return;
  try {
    sessionStorage.setItem(FORGE_BRIEF_KEY, JSON.stringify({ tool, payload, ts: Date.now() }));
  } catch {
    /* private mode / disabled */
  }
}

// Minimal studio background
const LOVABLE_BG = "#ffffff";

// Fenced ```code``` block with a copy button — used when Forge returns a
// generated prompt inline.
function PromptBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked — user can still select+copy manually */
    }
  };
  return (
    <div className="my-2 rounded-lg border border-zinc-800 bg-zinc-950 overflow-hidden text-zinc-100">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800 bg-zinc-900/50">
        <span className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-400 font-medium">
          Generated prompt
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy prompt"}
          className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 transition-colors font-medium cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" /> Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="text-[11.5px] leading-relaxed text-zinc-200 whitespace-pre-wrap p-3 max-h-[360px] overflow-y-auto font-mono">
        {code}
      </pre>
    </div>
  );
}

// Lightweight markdown → JSX. Extracts ```fenced``` code blocks into a
// PromptBlock, then formats the surrounding prose with Manus AI clarity and style.
function renderInline(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, i) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-zinc-950">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-amber-700 font-mono text-[12px]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{token}</span>;
  });
}

function renderRich(text: string) {
  const segments: React.ReactNode[] = [];
  const fenceRe = /```(?:[a-zA-Z0-9-]+)?\n([\s\S]*?)```/g;
  let cursor = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  const renderProse = (chunk: string, baseKey: number) => {
    const nodes: React.ReactNode[] = [];
    const lines = chunk.split("\n");
    lines.forEach((line, i) => {
      const headingMatch = line.match(/^\s*(#{1,4})\s+(.*)/);
      const bulletMatch = line.match(/^\s*[-*]\s+(.*)/);
      const numberMatch = line.match(/^\s*(\d+)\.\s+(.*)/);
      const id = `${baseKey}-${i}`;

      if (headingMatch) {
        const level = headingMatch[1].length;
        nodes.push(
          <div
            key={id}
            className={`font-bold text-zinc-950 tracking-tight ${
              level <= 2 ? "text-[14.5px] mt-3 mb-1" : "text-[13.5px] mt-2 mb-0.5"
            }`}
          >
            {renderInline(headingMatch[2])}
          </div>,
        );
      } else if (bulletMatch) {
        nodes.push(
          <div key={id} className="flex items-start gap-2 pl-0.5 py-0.5">
            <span className="text-amber-500 font-bold leading-none mt-1.5 select-none text-xs">
              •
            </span>
            <div className="flex-1 leading-relaxed text-[13.5px] text-zinc-800">
              {renderInline(bulletMatch[1])}
            </div>
          </div>,
        );
      } else if (numberMatch) {
        nodes.push(
          <div key={id} className="flex items-start gap-2 pl-0.5 py-0.5">
            <span className="font-semibold text-zinc-950 text-[12px] min-w-[16px] select-none mt-0.5">
              {numberMatch[1]}.
            </span>
            <div className="flex-1 leading-relaxed text-[13.5px] text-zinc-800">
              {renderInline(numberMatch[2])}
            </div>
          </div>,
        );
      } else if (line.trim() === "") {
        nodes.push(<div key={id} className="h-2" />);
      } else {
        nodes.push(
          <div key={id} className="leading-relaxed text-[13.5px] text-zinc-800">
            {renderInline(line)}
          </div>,
        );
      }
    });
    return nodes;
  };

  while ((match = fenceRe.exec(text)) !== null) {
    const before = text.slice(cursor, match.index);
    if (before.trim()) segments.push(...renderProse(before, key++));
    segments.push(<PromptBlock key={`code-${key++}`} code={match[1].trim()} />);
    cursor = match.index + match[0].length;
  }
  const tail = text.slice(cursor);
  if (tail.trim() || cursor === 0) segments.push(...renderProse(tail, key++));
  return segments;
}

function apiBase() {
  return typeof window !== "undefined" && window.location.hostname.endsWith("promptive.pl")
    ? "https://promptforge-ai-nu.vercel.app"
    : "";
}

const DEFAULT_STARTER_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website — Promptive AI</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-zinc-950 text-zinc-100 font-sans antialiased min-h-screen flex flex-col">
  <header class="border-b border-zinc-800 bg-zinc-900/90 backdrop-blur sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-amber-400 text-zinc-950 font-extrabold flex items-center justify-center text-sm">P</div>
        <span class="font-bold text-lg tracking-tight text-white">Promptive Web App</span>
      </div>
      <nav class="hidden md:flex items-center gap-6 text-sm text-zinc-400 font-medium">
        <a href="#features" class="hover:text-amber-400 transition">Features</a>
        <a href="#preview" class="hover:text-amber-400 transition">Preview</a>
        <a href="#contact" class="hover:text-amber-400 transition">Contact</a>
      </nav>
      <a href="#contact" class="px-4 py-2 rounded-lg bg-amber-400 text-zinc-950 font-bold text-xs hover:bg-amber-300 transition">Launch Project</a>
    </div>
  </header>

  <main class="flex-1">
    <section class="max-w-4xl mx-auto px-6 py-20 text-center">
      <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-6">
        <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
        Live AI Website Studio
      </span>
      <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
        Modern AI-Generated Website
      </h1>
      <p class="text-lg text-zinc-400 mb-8 max-w-2xl mx-auto">
        Edit this code in real time or use the AI assistant to customize design, content, and layout.
      </p>
      <div class="flex flex-wrap gap-4 justify-center">
        <button onclick="alert('Your website is ready for launch!')" class="px-6 py-3 rounded-xl bg-amber-400 text-zinc-950 font-bold hover:bg-amber-300 transition shadow-lg shadow-amber-400/20">
          Try Interactive Action
        </button>
        <a href="#features" class="px-6 py-3 rounded-xl bg-zinc-900 text-zinc-200 border border-zinc-800 font-semibold hover:bg-zinc-800 transition">
          Explore Features
        </a>
      </div>
    </section>

    <section id="features" class="max-w-6xl mx-auto px-6 py-16 border-t border-zinc-800/80">
      <div class="grid md:grid-cols-3 gap-6">
        <div class="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-amber-400/50 transition">
          <div class="w-10 h-10 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center font-bold text-xl mb-4">⚡</div>
          <h3 class="font-bold text-lg text-white mb-2">Instant Live Editing</h3>
          <p class="text-zinc-400 text-sm">Modify code and styling directly in the live editor alongside real-time preview.</p>
        </div>
        <div class="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-amber-400/50 transition">
          <div class="w-10 h-10 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center font-bold text-xl mb-4">📱</div>
          <h3 class="font-bold text-lg text-white mb-2">Fully Responsive</h3>
          <p class="text-zinc-400 text-sm">Preview your website seamlessly across mobile, tablet, and desktop screens.</p>
        </div>
        <div class="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-amber-400/50 transition">
          <div class="w-10 h-10 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center font-bold text-xl mb-4">📦</div>
          <h3 class="font-bold text-lg text-white mb-2">Ready ZIP / HTML Export</h3>
          <p class="text-zinc-400 text-sm">Download a complete production package ready for Vercel or any hosting provider.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="border-t border-zinc-800 py-8 text-center text-zinc-500 text-sm">
    &copy; 2026 Promptive Web Studio. Built with Promptive AI Studio.
  </footer>
</body>
</html>`;

function LiveWebsiteStudioModal({
  html,
  onUpdateHtml,
  onClose,
}: {
  html: string;
  onUpdateHtml: (newHtml: string) => void;
  onClose: () => void;
}) {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "ai">("preview");
  const [codeValue, setCodeValue] = useState(html);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isAiApplying, setIsAiApplying] = useState(false);
  const [previewBlobUrl, setPreviewBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    setCodeValue(html);
  }, [html]);

  useEffect(() => {
    const blob = new Blob([codeValue], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    setPreviewBlobUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [codeValue]);

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setCodeValue(val);
    onUpdateHtml(val);
  };

  const downloadHtml = () => {
    const blob = new Blob([codeValue], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const downloadZip = async () => {
    try {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      zip.file("index.html", codeValue);
      zip.file("README.md", `# Live Website\n\nGenerated with Promptive AI Studio.`);
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "website-export.zip";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
      }, 1000);
    } catch {
      downloadHtml();
    }
  };

  const applyAiModification = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiApplying(true);
    try {
      const res = await fetch(`${apiBase()}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Modify this HTML code according to instruction: "${aiPrompt}". Return the FULL updated HTML code inside a \`\`\`html code block:\n\n${codeValue}`,
            },
          ],
        }),
      });
      const data = await res.json();
      if (data?.reply) {
        const codeMatch = data.reply.match(/```(?:html)?\s*([\s\S]*?)```/);
        if (codeMatch && codeMatch[1].trim().length > 100) {
          const newCode = codeMatch[1].trim();
          setCodeValue(newCode);
          onUpdateHtml(newCode);
        }
      }
    } catch {
      /* ignore */
    } finally {
      setIsAiApplying(false);
      setAiPrompt("");
      setActiveTab("preview");
    }
  };

  const viewportWidths = {
    desktop: "w-full",
    tablet: "w-[768px] max-w-full",
    mobile: "w-[375px] max-w-full",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-6xl h-[92vh] bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden">
        {/* Studio Bar */}
        <div className="h-14 px-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-amber-400 flex items-center justify-center overflow-hidden">
              <img src={beeLogo} alt="Promptive" className="w-6 h-6 object-contain" />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                Live Website Studio
                <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-400 text-[10px] font-semibold border border-amber-400/30">
                  Interactive Preview
                </span>
              </div>
            </div>
          </div>

          {/* Viewport controls */}
          <div className="hidden sm:flex items-center bg-zinc-900 rounded-lg p-1 border border-zinc-800">
            <button
              onClick={() => setViewport("desktop")}
              className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
                viewport === "desktop"
                  ? "bg-amber-400 text-zinc-950 font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              Desktop
            </button>
            <button
              onClick={() => setViewport("tablet")}
              className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
                viewport === "tablet"
                  ? "bg-amber-400 text-zinc-950 font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              Tablet
            </button>
            <button
              onClick={() => setViewport("mobile")}
              className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 transition-colors ${
                viewport === "mobile"
                  ? "bg-amber-400 text-zinc-950 font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Mobile
            </button>
          </div>

          {/* Tab selectors & Actions */}
          <div className="flex items-center gap-2">
            <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
              <button
                onClick={() => setActiveTab("preview")}
                className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                  activeTab === "preview"
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Preview
              </button>
              <button
                onClick={() => setActiveTab("code")}
                className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
                  activeTab === "code" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                Code
              </button>
              <button
                onClick={() => setActiveTab("ai")}
                className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
                  activeTab === "ai"
                    ? "bg-zinc-800 text-amber-400"
                    : "text-zinc-400 hover:text-amber-400"
                }`}
              >
                <Wand2 className="w-3.5 h-3.5" />
                Ask AI
              </button>
            </div>

            {previewBlobUrl && (
              <a
                href={previewBlobUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium border border-zinc-700 transition"
              >
                Open ↗
              </a>
            )}

            <button
              onClick={downloadZip}
              className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold transition flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              ZIP
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center transition ml-1"
              aria-label="Close studio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Studio Content Area */}
        <div className="flex-1 bg-zinc-950 overflow-hidden flex flex-col relative">
          {activeTab === "ai" && (
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ask AI to modify the website (e.g. add dark mode, hero header, contact form)..."
                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-amber-400"
                onKeyDown={(e) => e.key === "Enter" && applyAiModification()}
              />
              <button
                onClick={applyAiModification}
                disabled={isAiApplying || !aiPrompt.trim()}
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-zinc-950 font-bold text-xs rounded-lg transition flex items-center gap-1.5"
              >
                {isAiApplying ? (
                  <RotateCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Wand2 className="w-3.5 h-3.5" />
                )}
                Apply
              </button>
            </div>
          )}

          {activeTab === "code" ? (
            <div className="flex-1 p-4 flex flex-col">
              <div className="text-xs text-zinc-400 mb-2 font-mono flex items-center justify-between">
                <span>index.html — Direct Live Code Editor</span>
                <span className="text-amber-400 font-semibold">
                  Changes apply immediately to live preview
                </span>
              </div>
              <textarea
                value={codeValue}
                onChange={handleCodeChange}
                className="flex-1 w-full bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-xl p-4 font-mono text-xs leading-relaxed outline-none focus:border-amber-400/80 resize-none"
                spellCheck={false}
              />
            </div>
          ) : (
            <div className="flex-1 p-4 flex items-center justify-center bg-zinc-950/60 overflow-auto">
              {previewBlobUrl ? (
                <div
                  className={`bg-white rounded-xl shadow-2xl overflow-hidden transition-all duration-200 border border-zinc-800 ${viewportWidths[viewport]}`}
                  style={{ height: "100%", minHeight: "540px" }}
                >
                  <iframe
                    src={previewBlobUrl}
                    title="Live Website Preview"
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <div className="text-zinc-500 text-xs">Generating preview...</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function PlanBadgeIcon({
  plan = "free",
  size = "md",
}: {
  plan?: Plan;
  size?: "sm" | "md" | "lg";
}) {
  const Icon = plan === "max" ? Crown : plan === "pro" ? Zap : Rocket;
  const sizeClasses = {
    sm: "w-5 h-5 rounded-md",
    md: "w-6 h-6 rounded-lg",
    lg: "w-8 h-8 rounded-xl",
  }[size];
  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4",
  }[size];

  return (
    <div
      className={`${sizeClasses} bg-gradient-to-b from-white to-zinc-100/95 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_1px_3px_rgba(0,0,0,0.08)] border border-zinc-200/90 flex items-center justify-center flex-shrink-0`}
    >
      <Icon className={`${iconSizes} text-zinc-900`} strokeWidth={2.2} />
    </div>
  );
}

export function AIChatStudio() {
  const { sessions, activeSessionId, saveCurrentMessages, newChat } = useChatStore();

  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [images, setImages] = useState<Attachment[]>([]);
  const [showLaunchStudio, setShowLaunchStudio] = useState(false);
  const [websiteHtml, setWebsiteHtml] = useState(DEFAULT_STARTER_HTML);
  const [chatMode, setChatMode] = useState<"build" | "prompt">("build");
  const [modeMenuOpen, setModeMenuOpen] = useState(false);
  const [plusMenuOpen, setPlusMenuOpen] = useState(false);
  const [replyingTo, setReplyingTo] = useState<{
    role: "user" | "assistant";
    content: string;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const modeMenuRef = useRef<HTMLDivElement>(null);
  const plusMenuRef = useRef<HTMLDivElement>(null);

  const { currentUser, getRemaining } = useAuthStore();
  const firstName = currentUser?.name?.trim().split(/\s+/)[0] ?? "";
  const plan = currentUser?.plan ?? "free";
  const planLabel = PLAN_NAMES[plan];
  const remaining = mounted ? getRemaining() : "—";

  const empty = messages.length === 0;

  useEffect(() => setMounted(true), []);

  // Sync active chat session from store
  useEffect(() => {
    setReplyingTo(null);
    if (activeSessionId) {
      const currentSessions = useChatStore.getState().sessions;
      const session = currentSessions.find((s) => s.id === activeSessionId);
      if (session) {
        setMessages(session.messages);
        setChatMode(session.mode);
      }
    } else {
      setMessages([]);
    }
  }, [activeSessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  useEffect(() => {
    if (!modeMenuOpen) return;
    const handler = (e: MouseEvent) => {
      if (modeMenuRef.current && !modeMenuRef.current.contains(e.target as Node)) {
        setModeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [modeMenuOpen]);

  useEffect(() => {
    if (!plusMenuOpen) return;
    const handler = (e: MouseEvent) => {
      if (plusMenuRef.current && !plusMenuRef.current.contains(e.target as Node)) {
        setPlusMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [plusMenuOpen]);

  const pickFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const room = MAX_IMAGES - images.length;
    if (room <= 0) {
      setError(`You can attach up to ${MAX_IMAGES} files.`);
      return;
    }
    const files = Array.from(fileList).slice(0, room);
    const parts = (await Promise.all(files.map(fileToAttachment))).filter(
      (p): p is Attachment => !!p && !!p.data,
    );
    if (parts.length) setImages((prev) => [...prev, ...parts].slice(0, MAX_IMAGES));
    if (fileRef.current) fileRef.current.value = "";
    if (zipRef.current) zipRef.current.value = "";
  };

  const removeImage = (idx: number) => setImages((prev) => prev.filter((_, i) => i !== idx));

  const handleReply = (targetMsg: Msg) => {
    setReplyingTo({ role: targetMsg.role, content: targetMsg.content });
    setTimeout(() => {
      taRef.current?.focus();
    }, 50);
  };

  const send = async (text: string) => {
    const content = text.trim();
    if ((!content && images.length === 0) || loading) return;
    setError(null);
    const attached = images;
    const currentReplyTo = replyingTo;
    setReplyingTo(null);

    const next: Msg[] = [
      ...messages,
      {
        role: "user",
        content,
        ...(currentReplyTo ? { replyTo: currentReplyTo } : {}),
        ...(attached.length ? { images: attached } : {}),
      },
    ];
    setMessages(next);
    saveCurrentMessages(next, chatMode);
    setInput("");
    setImages([]);
    setLoading(true);
    try {
      const res = await fetch(`${apiBase()}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: chatMode,
          messages: next.map(({ role, content, images, replyTo }) => {
            let enrichedContent = content;
            if (replyTo) {
              const sender = replyTo.role === "assistant" ? "Forge" : "User";
              const quoteSnippet = replyTo.content.slice(0, 350).replace(/\r?\n+/g, " ");
              enrichedContent = `[In reply to earlier message (${sender}: "${quoteSnippet}")]:\n${content}`;
            }
            return {
              role,
              content: enrichedContent,
              ...(images?.length
                ? { images: images.map(({ mimeType, data }) => ({ mimeType, data })) }
                : {}),
            };
          }),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong.");
      const updatedMessages: Msg[] = [
        ...next,
        {
          role: "assistant",
          content: data.reply || "…",
          action: data.action ?? null,
          siteBuild: data.siteBuild ?? null,
        },
      ];
      setMessages(updatedMessages);
      saveCurrentMessages(updatedMessages, chatMode);

      // Trigger background & browser notification
      notifyTaskComplete({
        title: "Promptive AI: Odpowiedź gotowa!",
        body: data.siteBuild
          ? "Strona została wygenerowana i jest gotowa do podglądu."
          : "Odpowiedź AI jest gotowa do przeczytania.",
        tag: "promptive-chat-message",
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to reach the AI.");
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  const autoGrow = () => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
  };

  const composer = (
    <div className="w-full">
      {error && (
        <div className="mb-2 text-[12px] text-rose-200 bg-rose-500/15 border border-rose-400/25 rounded-lg px-3 py-2 backdrop-blur">
          {error}
        </div>
      )}
      <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10 transition-all px-4 pt-3 pb-2.5">
        {/* Reply Context Banner */}
        {replyingTo && (
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 mb-2.5 bg-zinc-100/90 border-l-2 border-zinc-500 rounded-r-lg text-xs">
            <div className="flex items-center gap-2 overflow-hidden">
              <Reply className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
              <span className="font-bold text-zinc-800 flex-shrink-0 text-[11.5px]">
                {replyingTo.role === "assistant" ? "Forge" : "Your message"}:
              </span>
              <span className="text-zinc-600 truncate text-[11.5px]">
                "{replyingTo.content.slice(0, 85).replace(/\r?\n+/g, " ")}"
              </span>
            </div>
            <button
              type="button"
              onClick={() => setReplyingTo(null)}
              className="p-1 text-zinc-400 hover:text-zinc-700 rounded-md transition-colors cursor-pointer"
              title="Cancel reply"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {images.length > 0 && (
          <div className="flex flex-wrap gap-2 px-1 pb-2">
            {images.map((im, i) => (
              <div
                key={i}
                className="relative w-14 h-14 rounded-lg overflow-hidden border border-zinc-200 shadow-xs flex items-center justify-center bg-zinc-50"
              >
                {im.mimeType?.startsWith("image/") ? (
                  <img src={im.dataUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center p-1 text-center">
                    <FolderArchive className="w-5 h-5 text-zinc-700" />
                    <span className="text-[8px] text-zinc-600 truncate max-w-[48px] font-medium mt-0.5">
                      {im.name || "ZIP"}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  aria-label="Remove attachment"
                  className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-zinc-900/80 text-white flex items-center justify-center hover:bg-zinc-900"
                >
                  <X className="w-3 h-3" strokeWidth={2.5} />
                </button>
              </div>
            ))}
          </div>
        )}
        <input
          ref={fileRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => pickFiles(e.target.files)}
        />
        <input
          ref={zipRef}
          type="file"
          accept=".zip,application/zip,application/x-zip-compressed"
          multiple
          className="hidden"
          onChange={(e) => pickFiles(e.target.files)}
        />
        <textarea
          ref={taRef}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            autoGrow();
          }}
          onKeyDown={onKeyDown}
          rows={1}
          placeholder={
            empty
              ? chatMode === "prompt"
                ? "Ask Forge to generate a prompt..."
                : "Ask Forge to build a website..."
              : replyingTo
                ? "Reply to this message…"
                : "Reply to Forge…"
          }
          className="w-full resize-none bg-transparent text-[15px] text-zinc-900 placeholder-zinc-400 outline-none max-h-[160px] leading-relaxed font-normal"
        />
        <div className="flex items-center justify-between mt-2">
          {/* Plus button with options popup */}
          <div className="relative" ref={plusMenuRef}>
            <button
              type="button"
              onClick={() => setPlusMenuOpen((v) => !v)}
              aria-label="Add attachment"
              title="Add options"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-700 border border-zinc-200 bg-white hover:bg-zinc-50 hover:text-zinc-900 transition-colors cursor-pointer shadow-xs"
            >
              <Plus
                className={`w-4 h-4 transition-transform duration-150 ${plusMenuOpen ? "rotate-45" : ""}`}
              />
            </button>

            <AnimatePresence>
              {plusMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.96 }}
                  animate={{ opacity: 1, y: -4, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.12, ease: "easeOut" }}
                  className="absolute left-0 bottom-full mb-1.5 w-52 rounded-xl bg-white border border-zinc-200 shadow-xl p-1 z-50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPlusMenuOpen(false);
                      fileRef.current?.click();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[12px] text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors cursor-pointer"
                  >
                    <Paperclip className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                    <div className="font-semibold text-zinc-900">Attach files</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPlusMenuOpen(false);
                      zipRef.current?.click();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[12px] text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors cursor-pointer mt-0.5"
                  >
                    <FolderArchive className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-zinc-900">Launch your website</div>
                      <div className="text-[10px] text-zinc-500 font-normal">ZIP folders only</div>
                    </div>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-2.5">
            {/* Mode selector (Build vs Prompt) */}
            <div
              className="relative"
              ref={modeMenuRef}
              onMouseEnter={() => setModeMenuOpen(true)}
              onMouseLeave={() => setModeMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setModeMenuOpen((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all cursor-pointer bg-white text-zinc-800 border border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300 shadow-xs"
              >
                <span>{chatMode === "build" ? "Build" : "Prompt"}</span>
                <ChevronDown
                  className={`w-3 h-3 text-zinc-500 transition-transform duration-150 ${
                    modeMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {modeMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.96 }}
                    animate={{ opacity: 1, y: -4, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.12, ease: "easeOut" }}
                    className="absolute right-0 bottom-full mb-1.5 w-48 rounded-xl bg-white border border-zinc-200 shadow-xl p-1 z-50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setChatMode("build");
                        setModeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-[12px] transition-colors cursor-pointer ${
                        chatMode === "build"
                          ? "bg-zinc-100 text-zinc-950 font-bold"
                          : "text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-zinc-900">Build</div>
                        <div className="text-[10px] text-zinc-500 font-normal">
                          Generate websites directly
                        </div>
                      </div>
                      {chatMode === "build" && (
                        <Check className="w-3.5 h-3.5 text-zinc-900 flex-shrink-0 ml-2" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setChatMode("prompt");
                        setModeMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-[12px] transition-colors cursor-pointer mt-0.5 ${
                        chatMode === "prompt"
                          ? "bg-zinc-100 text-zinc-950 font-bold"
                          : "text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-zinc-900">Prompt</div>
                        <div className="text-[10px] text-zinc-500 font-normal">
                          Generate AI prompts only
                        </div>
                      </div>
                      {chatMode === "prompt" && (
                        <Check className="w-3.5 h-3.5 text-zinc-900 flex-shrink-0 ml-2" />
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => send(input)}
              disabled={(!input.trim() && images.length === 0) || loading}
              className="w-8 h-8 rounded-lg bg-amber-400 text-zinc-950 flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-amber-300 border border-amber-500/40 cursor-pointer"
              aria-label="Send"
            >
              <ArrowUp className="w-4 h-4 text-zinc-950" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section>
      {/* Main chat surface sitting directly on the background */}
      <div className="relative w-full">
        {empty ? (
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-8 sm:py-12 min-h-[calc(100vh-140px)]">
            <h2 className="text-[28px] sm:text-[42px] font-extrabold tracking-tight text-zinc-900 leading-[1.1]">
              {mounted && firstName ? `What's on your mind, ${firstName}?` : "What's on your mind?"}
            </h2>
            <p className="text-[14px] text-zinc-600 mt-2 max-w-md">
              {chatMode === "prompt"
                ? "Generate prompts for Claude Code, Lovable, ChatGPT, Gemini, and Cursor."
                : "Build complete, production-ready websites directly in real time."}
            </p>

            <div className="w-full max-w-2xl mt-8">{composer}</div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col justify-between min-h-[calc(100vh-140px)] py-4">
            <div className="flex-1 px-2 sm:px-4 py-4">
              <div className="max-w-2xl mx-auto space-y-4">
                {messages.map((m, i) => {
                  const firstAssistantIdx = messages.findIndex(
                    (msgItem) => msgItem.role === "assistant",
                  );
                  return (
                    <MessageBubble
                      key={i}
                      msg={m}
                      plan={plan}
                      isFirstAssistant={i === firstAssistantIdx}
                      onReply={handleReply}
                      onOpenStudio={(html) => {
                        if (html) setWebsiteHtml(html);
                        setShowLaunchStudio(true);
                      }}
                    />
                  );
                })}
                {loading && (
                  <div className="flex flex-col gap-1.5 pl-1 py-1">
                    <div className="flex items-center gap-2">
                      <PlanBadgeIcon plan={plan} size="sm" />
                      <span className="font-bold text-[13.5px] text-zinc-950 tracking-tight">
                        forge
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-500 text-[12.5px]">
                      <span className="flex gap-1 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-agent-pulse" />
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-agent-pulse"
                          style={{ animationDelay: "0.2s" }}
                        />
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-agent-pulse"
                          style={{ animationDelay: "0.4s" }}
                        />
                      </span>
                      <span className="text-[11.5px] text-zinc-400">
                        Thinking and forging response…
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} className="h-1" />
              </div>
            </div>
            <div className="pt-4 flex-shrink-0">
              <div className="max-w-2xl mx-auto">{composer}</div>
            </div>
          </div>
        )}
      </div>

      {/* Live Interactive Website Studio Modal */}
      {showLaunchStudio && (
        <LiveWebsiteStudioModal
          html={websiteHtml}
          onUpdateHtml={(newHtml) => setWebsiteHtml(newHtml)}
          onClose={() => setShowLaunchStudio(false)}
        />
      )}
    </section>
  );
}

function MessageBubble({
  msg,
  plan,
  isFirstAssistant = false,
  onReply,
  onOpenStudio,
}: {
  msg: Msg;
  plan: Plan;
  isFirstAssistant?: boolean;
  onReply?: (msg: Msg) => void;
  onOpenStudio?: (html?: string) => void;
}) {
  const isUser = msg.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard write fallback */
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} w-full`}
    >
      <div className={`max-w-[90%] sm:max-w-[85%] ${isUser ? "" : "w-full"}`}>
        {isUser && msg.images && msg.images.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2 justify-end">
            {msg.images.map((im, i) => (
              <img
                key={i}
                src={im.dataUrl}
                alt=""
                className="w-24 h-24 object-cover rounded-xl border border-white/15 shadow-md"
              />
            ))}
          </div>
        )}
        {isUser ? (
          <div className="group relative flex flex-col items-end">
            {msg.replyTo && (
              <div className="mb-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs flex items-center gap-1.5 text-left max-w-full">
                <Reply className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                <span className="font-semibold text-[11px] text-zinc-800">
                  {msg.replyTo.role === "assistant" ? "Forge" : "You"}:
                </span>
                <span className="truncate text-[11px] text-zinc-600 max-w-[200px] sm:max-w-[320px]">
                  "{msg.replyTo.content.slice(0, 85).replace(/\r?\n+/g, " ")}"
                </span>
              </div>
            )}

            <div className="text-[13.5px] leading-relaxed px-4 py-2.5 rounded-2xl bg-amber-400 text-zinc-950 font-semibold shadow-xs rounded-br-md border border-amber-500/40 ml-auto inline-block text-left">
              {msg.content}
            </div>

            {/* Quick action buttons on hover for user messages */}
            <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => handleCopy(msg.content)}
                className="p-1 rounded-md text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer"
                title={copied ? "Copied!" : "Copy message"}
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onReply?.(msg)}
                className="p-1 rounded-md text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer"
                title="Reply to this message"
              >
                <Reply className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2 group">
            {/* If assistant replied to a previous message */}
            {msg.replyTo && (
              <div className="mb-1 px-2.5 py-1 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs inline-flex items-center gap-1.5 text-left max-w-full">
                <Reply className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                <span className="font-semibold text-[11px] text-zinc-800">
                  {msg.replyTo.role === "assistant" ? "Forge" : "You"}:
                </span>
                <span className="truncate text-[11px] text-zinc-600 max-w-[200px] sm:max-w-[320px]">
                  "{msg.replyTo.content.slice(0, 85).replace(/\r?\n+/g, " ")}"
                </span>
              </div>
            )}

            {/* Manus-style Brand Header (Only shown on the first assistant message in each chat) */}
            {isFirstAssistant && (
              <div className="flex items-center gap-2 pl-0.5">
                <PlanBadgeIcon plan={plan} size="sm" />
                <span className="font-bold text-[13.5px] text-zinc-950 tracking-tight">forge</span>
              </div>
            )}

            {/* Manus-style Callout Banner (Only shown on the first assistant message in each chat) */}
            {isFirstAssistant && (
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-zinc-200/90 bg-white/90 text-[11.5px] text-zinc-600 shadow-2xs">
                  <Sparkles className="w-3 h-3 text-amber-500 flex-shrink-0" />
                  <span>This one’s on Forge — generated with Forge 1.0</span>
                </div>
              </div>
            )}

            {/* Assistant Response Text rendered directly on the background without white container */}
            {(msg.content.trim() || !msg.siteBuild) && (
              <div className="text-[14px] leading-relaxed text-zinc-900 px-0.5 py-0.5">
                <div className="space-y-2">{renderRich(msg.content)}</div>
              </div>
            )}

            {/* Action toolbar under assistant message */}
            <div className="flex items-center gap-1.5 pt-1 pl-0.5">
              <button
                type="button"
                onClick={() => handleCopy(msg.content)}
                className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer border border-transparent hover:border-zinc-200"
                title={copied ? "Copied!" : "Copy response"}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-[11.5px] text-emerald-600 font-medium">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="text-[11.5px]">Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onReply?.(msg)}
                className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors cursor-pointer border border-transparent hover:border-zinc-200"
                title="Reply to this message"
              >
                <Reply className="w-3.5 h-3.5" />
                <span className="text-[11.5px]">Reply</span>
              </button>
            </div>

            {msg.action && <ActionButton action={msg.action} />}
            {msg.siteBuild && (
              <SiteBuildBlock settings={msg.siteBuild.settings} onOpenStudio={onOpenStudio} />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* Site build in-chat: user clicks a button, we POST to /api/generate-site,
 * then embed a live iframe preview + HTML/ZIP downloads right inside the
 * chat message. Same pipeline as /new "Build the site for me" — no page
 * navigation required. */
function SiteBuildBlock({
  settings,
  onOpenStudio,
}: {
  settings: Record<string, unknown>;
  onOpenStudio?: (html?: string) => void;
}) {
  const [phase, setPhase] = useState<"idle" | "building" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [html, setHtml] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const autoBuildStarted = useRef(false);

  useEffect(() => {
    if (!html) {
      setPreviewUrl(null);
      return;
    }
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [html]);

  // Auto-build on mount — no button click needed. When Forge emits the
  // SITEBUILD marker after a chat exchange, the user expects the site to
  // start building itself immediately.
  useEffect(() => {
    if (autoBuildStarted.current) return;
    autoBuildStarted.current = true;
    // Kick off build after the message renders so the loading state is visible.
    setTimeout(() => build(), 100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const build = async () => {
    setPhase("building");
    setError(null);
    try {
      const res = await fetch(`${apiBase()}/api/generate-site`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings, images: [] }),
      });
      const data = await res.json();
      if (!res.ok || typeof data?.html !== "string" || data.html.length < 500) {
        const detail =
          Array.isArray(data?.diag) && data.diag.length
            ? ` (${String(data.diag[0]).slice(0, 140)})`
            : "";
        throw new Error(`${data?.error || "Empty HTML"}${detail}`);
      }
      setHtml(data.html);
      setPhase("done");
      // Auto-download the ZIP right away so the user has the file in their
      // Downloads before they even look at the preview.
      queueMicrotask(() => downloadZipWith(data.html));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Build failed");
      setPhase("error");
    }
  };

  const projectName = typeof settings.name === "string" ? settings.name : "site";
  const safeName =
    projectName
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "site";

  const downloadHtml = () => {
    if (!html) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const downloadZipWith = async (htmlSrc: string) => {
    try {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      zip.file("index.html", htmlSrc);
      zip.file(
        "README.md",
        `# ${projectName}\n\nGenerated by Promptive (https://promptive.pl).\n\nOpen \`index.html\` in a browser, or drop this folder into Vercel / Netlify / GitHub Pages.\n`,
      );
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${safeName}.zip`;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
      }, 1000);
    } catch {
      /* JSZip missing — the HTML download still works */
    }
  };
  const downloadZip = () => {
    if (html) downloadZipWith(html);
  };

  const openTab = () => {
    if (previewUrl) window.open(previewUrl, "_blank", "noopener");
  };

  if (phase === "idle") {
    return (
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={build}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold text-zinc-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-sm border border-amber-500/40"
        >
          🚀 Build the website here
        </button>
        {onOpenStudio && (
          <button
            type="button"
            onClick={() => onOpenStudio()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-[12.5px] font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors"
          >
            Launch Studio Editor ↗
          </button>
        )}
      </div>
    );
  }

  if (phase === "building") {
    return (
      <div className="mt-2.5 flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-[13px] text-white/75">
        <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-violet-400 animate-spin" />
        Forge is composing your site — this takes about 30–45 s.
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div className="mt-2.5 space-y-2">
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-[13px] text-red-200">
          Site build failed: {error || "unknown"}
        </div>
        <button
          type="button"
          onClick={build}
          className="text-[12px] text-white/70 hover:text-white underline"
        >
          Try again
        </button>
      </div>
    );
  }

  // done
  return (
    <div className="mt-2.5 rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-white/8 bg-white/[0.02]">
        <div className="text-[11.5px] text-white/60 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          {html && `${(html.length / 1024).toFixed(1)} KB · single file`}
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-white/5 rounded-md p-0.5">
            {(["desktop", "mobile"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setViewport(v)}
                className={`px-2 py-0.5 text-[10.5px] font-semibold rounded capitalize transition-colors ${
                  viewport === v ? "bg-white/20 text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={openTab}
            className="text-[11px] px-2 py-1 rounded-md bg-white/8 hover:bg-white/12 text-white/75 transition-colors"
          >
            Open ↗
          </button>
          <button
            type="button"
            onClick={downloadHtml}
            className="text-[11px] px-2 py-1 rounded-md bg-white/8 hover:bg-white/12 text-white/75 transition-colors"
          >
            HTML
          </button>
          <button
            type="button"
            onClick={downloadZip}
            className="text-[11px] px-2.5 py-1 rounded-md text-white font-bold transition-all hover:brightness-110"
            style={{ background: "linear-gradient(135deg,#a855f7,#6d28d9)" }}
          >
            ZIP
          </button>
        </div>
      </div>
      {previewUrl && (
        <div className="bg-black/40 p-2 flex items-center justify-center">
          <div
            className={`bg-white rounded-lg overflow-hidden transition-all ${
              viewport === "desktop" ? "w-full" : "w-[380px] max-w-full"
            }`}
            style={{ height: 480 }}
          >
            <iframe
              src={previewUrl}
              title="Site preview"
              sandbox="allow-scripts allow-same-origin allow-forms"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ActionButton({ action }: { action: NonNullable<Msg["action"]> }) {
  const cls =
    "mt-2.5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold text-white transition-all hover:brightness-110 hover:-translate-y-0.5";
  const style = {
    background: "linear-gradient(135deg,#7cb6ff,#2563eb)",
    boxShadow: "0 8px 26px rgba(37,99,235,0.4)",
  } as const;
  const hasPayload = action.payload && Object.keys(action.payload).length > 0;
  const label = hasPayload ? `${action.label} (pre-filled)` : action.label;
  const inner = (
    <>
      {label}{" "}
      {action.external ? (
        <ExternalLink className="w-4 h-4" />
      ) : (
        <ArrowUp className="w-4 h-4 rotate-45" />
      )}
    </>
  );
  const onClick = () => stashBrief(action.tool, action.payload);
  return action.external ? (
    <a
      href={action.href}
      target="_blank"
      rel="noreferrer"
      className={cls}
      style={style}
      onClick={onClick}
    >
      {inner}
    </a>
  ) : (
    <Link href={action.href} className={cls} style={style} onClick={onClick}>
      {inner}
    </Link>
  );
}
