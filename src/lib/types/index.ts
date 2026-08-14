export type WebsiteType =
  | "landing"
  | "portfolio"
  | "saas"
  | "ecommerce"
  | "restaurant"
  | "hotel"
  | "agency"
  | "blog"
  | "corporate"
  | "startup"
  | "medical"
  | "automotive"
  | "fashion"
  | "architecture"
  | "music"
  | "gaming"
  | "education"
  | "fintech"
  | "nft"
  | "other";

export type Industry =
  | "technology"
  | "finance"
  | "healthcare"
  | "retail"
  | "hospitality"
  | "media"
  | "education"
  | "real-estate"
  | "automotive"
  | "fashion"
  | "food-beverage"
  | "entertainment"
  | "sports"
  | "travel"
  | "other";

export type StylePreset =
  | "apple"
  | "luxury"
  | "startup"
  | "agency"
  | "cyberpunk"
  | "minimal"
  | "editorial"
  | "gaming"
  | "fintech"
  | "ai"
  | "saas"
  | "architecture"
  | "fashion"
  | "portfolio"
  | "restaurant"
  | "hotel"
  | "medical"
  | "automotive"
  | "corporate"
  | "landing"
  | "custom";

export type Framework =
  "nextjs" | "react" | "astro" | "vue" | "nuxt" | "svelte" | "html" | "google-ai-studio";

export type DesignStyle =
  "claymorphism" | "glassmorphism" | "minimalism" | "spatial-ui" | "brutalism" | "bento-ui";

export type AnimationLib = "framer-motion" | "gsap" | "motion-one" | "css" | "none";

export type AnimationLevel = 1 | 2 | 3 | 4 | 5;
export type CreativityLevel = 1 | 2 | 3 | 4 | 5;
export type LuxuryLevel = 1 | 2 | 3 | 4 | 5;

export interface ProjectSettings {
  name: string;
  description: string;
  websiteType: WebsiteType;
  industry: Industry;
  targetAudience: string;
  brandPersonality: string[];
  businessGoals: string[];
  language: string;
  tone: string;
  targetCountry: string;
  targetDevices: ("desktop" | "tablet" | "mobile")[];
  darkMode: "dark" | "light" | "system";
  framework: Framework;
  animationLib: AnimationLib[];
  stylePreset: StylePreset;
  designStyle?: DesignStyle;
  animationLevel: AnimationLevel;
  creativityLevel: CreativityLevel;
  luxuryLevel: LuxuryLevel;
  appleFeeling: number;
  minimalism: number;
  interactivity: number;
  performancePriority: number;
  seoPriority: number;
  accessibilityPriority: number;
  customInstructions?: string;
  graphicsComplexity: "simple" | "advanced";
  maxSuiteMode: boolean;
  animationMode: "static" | "animated";
  includeSeoPositioning?: boolean;
  aiTarget: "claude-code" | "lovable" | "google-ai-studio";
  redesignMode?: boolean;
  currentSiteUrl?: string;
  redesignGoals?: string;
  /** "prompt" (default) → produces a Markdown master prompt the user pastes
   * into Claude Code / Lovable. "site" → Promptive builds the actual
   * single-file HTML site itself, streams a preview, and offers a ZIP. */
  outputMode?: "prompt" | "site";
  /** User-uploaded images embedded in the generated site (site mode only).
   * Compressed client-side to keep the API request small. */
  userImages?: UserImage[];
}

export interface UserImage {
  id: string;
  label: string; // "hero", "team photo", "product shot", etc.
  dataUri: string; // data:image/jpeg;base64,...
  width: number;
  height: number;
  bytes: number;
}

export interface AgentOutput {
  agentId: string;
  agentName: string;
  status: "pending" | "running" | "done" | "error";
  output: string;
  duration?: number;
  tokens?: number;
}

export interface GeneratedPrompt {
  id: string;
  projectId: string;
  content: string;
  wordCount: number;
  tokenEstimate: number;
  qualityScore: number;
  complexityScore: number;
  sections: PromptSection[];
  createdAt: string;
}

export interface PromptSection {
  id: string;
  title: string;
  content: string;
  agentSource: string;
  wordCount: number;
}

export interface Project {
  id: string;
  settings: ProjectSettings;
  agentOutputs: AgentOutput[];
  generatedPrompt?: GeneratedPrompt;
  analysis?: ProjectAnalysis;
  status: "draft" | "generating" | "complete" | "error";
  favorite: boolean;
  tags: string[];
  folder?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectAnalysis {
  creative: CreativeOutput;
  brand: BrandOutput;
  ux: UXOutput;
  design: DesignOutput;
  motion: MotionOutput;
  frontend: FrontendOutput;
  performance: PerformanceOutput;
  accessibility: AccessibilityOutput;
  seo: SEOOutput;
}

export interface CreativeOutput {
  concept: string;
  emotion: string;
  storytelling: string;
  brandVoice: string;
  keyMessages: string[];
  visualMetaphors: string[];
  copyHero: string;
  copyTagline: string;
}

export interface BrandOutput {
  positioning: string;
  audience: string;
  competitors: string[];
  differentiators: string[];
  brandValues: string[];
  communication: string;
}

export interface UXOutput {
  userJourney: string;
  informationArchitecture: string[];
  keyInteractions: string[];
  conversionPoints: string[];
  userPersona: string;
}

export interface DesignOutput {
  colorPalette: ColorPalette;
  typography: TypographySystem;
  spacingScale: string;
  componentLibrary: string[];
  designPrinciples: string[];
  layoutGrid: string;
}

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  gradient: string;
  semantic: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
}

export interface TypographySystem {
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  scale: Record<string, string>;
  weights: Record<string, number>;
}

export interface MotionOutput {
  philosophy: string;
  enterAnimations: string[];
  scrollEffects: string[];
  hoverEffects: string[];
  pageTransitions: string;
  loadingExperience: string;
  microInteractions: string[];
  performanceBudget: string;
}

export interface FrontendOutput {
  stack: string[];
  architecture: string;
  folderStructure: string;
  keyDependencies: string[];
  codePatterns: string[];
  stateManagement: string;
  dataFetching: string;
}

export interface PerformanceOutput {
  targets: Record<string, string>;
  strategies: string[];
  caching: string;
  imageOptimization: string;
  bundleStrategy: string;
}

export interface AccessibilityOutput {
  wcagLevel: "A" | "AA" | "AAA";
  keyRequirements: string[];
  ariaPatterns: string[];
  keyboardNavigation: string;
  colorContrast: string;
}

export interface SEOOutput {
  strategy: string;
  metaTemplate: string;
  structuredData: string[];
  contentStrategy: string;
  technicalSEO: string[];
  keywords: string[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  preset: StylePreset;
  websiteType: WebsiteType;
  previewImage?: string;
  tags: string[];
  popularity: number;
  settings: Partial<ProjectSettings>;
}

export interface HistoryEntry {
  id: string;
  projectId: string;
  projectName: string;
  description: string;
  preset: StylePreset;
  wordCount: number;
  qualityScore: number;
  createdAt: string;
  favorite: boolean;
  tags: string[];
}
