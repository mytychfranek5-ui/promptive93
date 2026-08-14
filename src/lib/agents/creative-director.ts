import type { AgentDefinition, AgentContext, AgentResult } from "./types";
import { estimateTokens } from "@/lib/utils";

export const creativeDirectorAgent: AgentDefinition = {
  id: "creative-director",
  name: "Creative Director",
  role: "Vision & Storytelling",
  description: "Creates the overall creative vision, emotional narrative, and brand personality",
  icon: "🎬",
  color: "#f472b6",
  run: (ctx: AgentContext): AgentResult => {
    const { settings, preset } = ctx;
    const p = settings;

    const emotionMap: Record<string, string> = {
      apple:
        "wonder, desire, and belonging — the feeling that this product will make your life better and simpler",
      luxury:
        "exclusivity, desire, aspiration, and quiet confidence — the feeling of owning something no one else has",
      startup:
        "excitement, ambition, and possibility — the feeling that this tool will 10x your results",
      agency:
        "inspiration, intrigue, and creative desire — the feeling you're seeing work you wish you'd made",
      cyberpunk:
        "power, transgression, and futuristic thrill — the feeling of being ahead of everyone else",
      minimal: "calm, clarity, and confidence — the feeling of breathing in a world of noise",
      editorial:
        "trust, depth, and intellectual engagement — the feeling of reading something worth your time",
      gaming:
        "epic immersion, competitive desire, and adrenaline — the feeling of entering another world",
      fintech:
        "security, growth, and control — the feeling that your money is working as hard as you are",
      ai: "awe, possibility, and intelligent partnership — the feeling of touching the future",
      saas: "efficiency, relief, and progress — the feeling that this will solve the problem you've been fighting",
      architecture:
        "spatial poetry, material richness, and quiet mastery — the feeling of a perfectly designed space",
      fashion: "desire, identity, and the transformative power of style — wearing your values",
      portfolio:
        "talent recognition, creative respect, and the urge to collaborate — finding someone you trust",
      restaurant: "appetite, anticipation, and the promise of an experience — a meal as a memory",
      hotel:
        "escape, luxury, and the complete surrender to rest — you've arrived somewhere special",
      medical: "trust, safety, and compassionate expertise — you're in the right hands",
      automotive:
        "power, freedom, and the physical thrill of perfect engineering — you belong behind this wheel",
      corporate:
        "confidence, stability, and the certainty that this partner will deliver — risk elimination",
      landing:
        "immediate clarity, compelling desire, and the urge to act now — this solves your problem",
      custom: "the unique emotion defined by the brand's purpose and audience",
    };

    const conceptMap: Record<string, string> = {
      apple:
        "The concept is radical simplicity. Every design decision removes friction between human and purpose. The website itself embodies the product philosophy: nothing unnecessary exists here.",
      luxury:
        "The concept is earned exclusivity. Every pixel communicates rarity. Visitors should feel they've been granted access to something not everyone finds. Restraint IS the luxury.",
      startup:
        "The concept is energetic conviction. The website is a manifesto for a better future. Bold, unapologetic, and relentlessly focused on communicating one thing: this changes everything.",
      agency:
        "The concept is the work showing the work. The website is itself a piece of creative output. Process, results, and personality weave together in a non-linear narrative that demonstrates capability.",
      cyberpunk:
        "The concept is digital disruption. The website breaks the rules of the web to make a statement about the brand breaking the rules of its industry. Transgression is the message.",
      minimal:
        "The concept is essence. Strip everything until only the irreducible truth remains. The website has only what absolutely must exist, and that restraint itself becomes the most powerful statement.",
      editorial:
        "The concept is thoughtful authority. Every piece of content is chosen with the same editorial judgment as a magazine cover story. The website respects the reader's time and intelligence.",
      gaming:
        "The concept is the gateway. The website IS the first level of the game. Entering it should feel like putting on headphones and entering another world. The fiction starts here.",
      fintech:
        "The concept is confident clarity. Financial products are complex; this website makes them feel obvious, safe, and inevitable. The design is the trust signal.",
      ai: "The concept is intelligence made tangible. The website must itself feel intelligent — responsive, personalized, demonstrating what AI capability means in a form visitors can touch and feel.",
      architecture:
        "The concept is spatial narrative. The website borrows from the experience of moving through an architectural space — anticipation, reveal, material, light. Scrolling becomes a journey.",
      fashion:
        "The concept is wearable identity. The website is not about clothes — it's about becoming someone. Every image and word sells a version of the visitor they want to be.",
      portfolio:
        "The concept is capability proof. The portfolio website is the most important piece of work in it. Every design decision demonstrates taste, skill, and creative intelligence.",
      restaurant:
        "The concept is anticipation as design material. Before a fork is lifted, the website creates hunger — for the food, the atmosphere, and the experience of being there.",
      hotel:
        "The concept is the first moment of escape. The website is where the vacation begins. Every image, word, and interaction should make visitors feel they've already arrived.",
      medical:
        "The concept is compassionate competence. Where most medical design chooses between warmth and authority, this design achieves both simultaneously. Visitors feel cared for and in expert hands.",
      automotive:
        "The concept is engineered desire. The website is a test drive. Performance, precision, and beauty are communicated through every interaction. You feel the car through the screen.",
      corporate:
        "The concept is dependable authority. In an age of disruption, this enterprise communication is the reassuring anchor. Trustworthy, proven, and consistently excellent.",
      landing:
        "The concept is a solved problem. Before visitors even read a word, the design communicates: this is the answer to what you were searching for. Conviction and clarity in perfect ratio.",
      custom:
        "The concept emerges from the unique intersection of brand purpose, audience need, and cultural moment.",
    };

    const content = `# CREATIVE DIRECTOR — VISION & NARRATIVE

## Creative Concept

${conceptMap[settings.stylePreset] || conceptMap.custom}

The ${p.name || "website"} should feel like ${preset.adjectives.slice(0, 3).join(", ")}. Every visitor should leave feeling ${emotionMap[settings.stylePreset] || "a powerful connection to the brand"}.

## Emotional Journey Map

When a visitor arrives at this website, they experience a precisely choreographed emotional sequence:

**Arrival (0-3 seconds):** Immediate visual impact. The hero creates a single, overwhelming impression. The brain says: "This is different. This is worth my attention."

**Engagement (3-30 seconds):** The first scroll reveals the brand's voice and world-view. Content and design work together to answer the subconscious question: "Is this for me?"

**Investment (30-120 seconds):** Deeper exploration rewards the visitor. Features, stories, and evidence build desire and eliminate objections. Each section unlocks a new level of understanding.

**Conversion:** By the time the call-to-action appears again, it feels not like a sales pressure but like a natural next step — the visitor is already sold.

## Brand Voice & Personality

**Voice:** ${p.tone || "sophisticated and purposeful"}
**Personality Traits:** ${preset.adjectives.join(", ")}
**What we sound like:** ${getVoiceDescription(settings.stylePreset, settings.tone)}
**What we never sound like:** ${preset.avoidAdjectives.join(", ")}

## Key Narrative Arc

${getStoryArc(settings)}

## Hero Copywriting Direction

**Headline Philosophy:** ${getHeadlinePhilosophy(settings.stylePreset)}

**Hero Headline (suggested):** ${getHeroHeadline(settings)}

**Hero Subheadline:** ${getSubheadline(settings)}

**Primary CTA:** ${getPrimaryCTA(settings)}
**Secondary CTA:** ${getSecondaryCTA(settings)}

## Section-by-Section Storytelling

${getSectionStories(settings)}

## Visual Metaphors & Symbolic Language

The design should consistently reference these visual metaphors:
${preset.adjectives.map((a) => `- **${a}:** translate this into ${a} design choices in spacing, color, motion, and typography`).join("\n")}

Imagery should always evoke: ${preset.imageStyle}

## Brand Hierarchy

1. **First thing visitors should feel:** Immediate desire/trust/recognition
2. **First thing they should understand:** The core value proposition in one breath
3. **First thing they should want to do:** ${getPrimaryCTA(settings)}
4. **What they tell others:** A single remarkable story about this brand

## Content Tone Guidelines

${getContentToneGuidelines(settings)}

## Competitive Differentiation Through Design

The design must communicate superiority over competitors through:
- **Sophistication level** that signals premium positioning
- **Detail quality** that implies product quality
- **Interaction richness** that communicates technological investment
- **Restraint** where competitors over-design, and **boldness** where they under-deliver

This website should feel like it costs more than competitors' websites because ${p.name || "this brand"} IS worth more.`;

    return {
      section: "Creative Vision",
      content,
      tokens: estimateTokens(content),
    };
  },
};

function getVoiceDescription(preset: string, tone: string): string {
  const voiceMap: Record<string, string> = {
    apple:
      "a thoughtful friend who happens to know more than anyone else. Never boastful, always certain",
    luxury: "a private club that doesn't advertise. Exclusive, precise, and quietly assured",
    startup:
      "a founder who sees the future clearly and can't wait to share it. Excited, direct, and relentlessly optimistic",
    agency:
      "a creative director showing work: opinionated, specific, and confident in every choice",
    minimal: "a philosopher who believes silence is the most powerful statement",
    gaming: "your best friend who games — enthusiastic, inside-reference fluent, and always hyped",
    fintech: "a trusted CFO advisor: clear, competent, and quietly brilliant",
    medical: "the best doctor you've ever seen: warmly professional and genuinely caring",
  };
  return voiceMap[preset] || `${tone || "authoritative"} and distinctive`;
}

function getStoryArc(settings: {
  websiteType: string;
  name: string;
  stylePreset: string;
  targetAudience: string;
}): string {
  return `The narrative begins with the visitor's **problem or desire** — clearly acknowledged and validated.

It pivots to the **insight** that changes everything: why existing solutions fall short and why ${settings.name || "this brand"} sees it differently.

It demonstrates **proof** through visual evidence, social validation, and specific details that generic competitors can't claim.

It ends with an **invitation**: not a sales pitch, but an obvious next step that feels like the visitor's idea.

The story speaks directly to: ${settings.targetAudience || "the ideal customer who already wants this but hasn't found the right expression of it yet"}.`;
}

function getHeadlinePhilosophy(preset: string): string {
  const philosophies: Record<string, string> = {
    apple:
      "One perfect, poetic sentence. Present tense. Declarative. Never a question or a feature list.",
    luxury: "Evocative fragment. Often 3-5 words. Never explains, only suggests.",
    startup: "Bold promise + reason to believe. What you do + who it's for. Maximum 10 words.",
    minimal: "The shortest possible statement of truth. Every word is irreplaceable.",
    gaming: "Epic. Present tense. Player-focused second person. All caps may be used.",
    medical: "Benefit-forward, patient-centered. Warm and specific. Never technical jargon first.",
    editorial: "Thought-provoking angle. The editorial headline that makes you read the story.",
  };
  return (
    philosophies[preset] || "Clear, compelling, and immediately understood. Benefits over features."
  );
}

function getHeroHeadline(settings: {
  name: string;
  description: string;
  stylePreset: string;
}): string {
  const desc = settings.description.toLowerCase();
  if (desc.includes("barber")) return "The Craft of Confidence";
  if (desc.includes("restaurant") || desc.includes("food")) return "A Table Worth Remembering";
  if (desc.includes("hotel") || desc.includes("resort"))
    return "Where Extraordinary Feels Ordinary";
  if (desc.includes("saas") || desc.includes("software"))
    return "Build Faster. Ship Better. Scale Without Limits.";
  if (desc.includes("agency") || desc.includes("design"))
    return "We Make the Internet Worth Looking At";
  if (desc.includes("portfolio")) return "Design That Does the Talking";
  if (desc.includes("fitness") || desc.includes("gym"))
    return "Become What You've Been Training For";
  if (desc.includes("medical") || desc.includes("health"))
    return "Better Health Starts With Better Care";
  return `${settings.name || "The Future"} — ${settings.description.split(" ").slice(0, 4).join(" ")}`;
}

function getSubheadline(settings: {
  description: string;
  targetAudience: string;
  stylePreset: string;
}): string {
  return `${settings.description}. Built specifically for ${settings.targetAudience || "those who demand excellence"}. Experience the difference that ${settings.stylePreset === "apple" ? "meticulous craftsmanship" : settings.stylePreset === "luxury" ? "uncompromising standards" : "exceptional design"} makes.`;
}

function getPrimaryCTA(settings: { websiteType: string; stylePreset: string }): string {
  const ctaMap: Record<string, string> = {
    landing: "Get Started Free",
    saas: "Start Free Trial",
    restaurant: "Reserve a Table",
    hotel: "Book Your Stay",
    portfolio: "View My Work",
    agency: "See Our Work",
    medical: "Book an Appointment",
    automotive: "Configure Your Vehicle",
    fintech: "Get Started",
    ecommerce: "Shop Now",
    startup: "Start Building Free",
  };
  return ctaMap[settings.websiteType] || "Get Started";
}

function getSecondaryCTA(settings: { websiteType: string; stylePreset: string }): string {
  const ctaMap: Record<string, string> = {
    saas: "Watch Demo →",
    startup: "See How It Works",
    agency: "Get a Quote",
    medical: "Learn More",
    automotive: "Book Test Drive",
    hotel: "Explore Rooms",
  };
  return ctaMap[settings.websiteType] || "Learn More →";
}

function getSectionStories(settings: { stylePreset: string; websiteType: string }): string {
  return `**1. Hero Section:** The brand in one breath. Maximum emotional impact. Zero ambiguity about what this is.

**2. Value Proposition / Features Section:** The "why it's different" — told through benefits the visitor actually cares about, not features the team is proud of. Show, don't tell. Each feature is a story.

**3. Social Proof / Testimonials:** The perspective shift. Going from first-person brand voice to third-person validation. Real results, real people. Specific numbers always beat vague claims.

**4. How It Works / Process:** Complexity made simple. Maximum 3-4 steps. The journey from problem to solution feels inevitable and obvious.

**5. Featured Work / Gallery / Products:** The evidence section. Let quality speak. Curate ruthlessly.

**6. About / Story Section:** The brand's origin as mythology. The founder's insight. The moment of conviction that started everything. This is where humans connect to brand.

**7. Final CTA Section:** The emotional crescendo. Remind visitors of the transformation waiting for them. Make saying yes feel easy and saying no feel like loss.`;
}

function getContentToneGuidelines(settings: {
  tone: string;
  stylePreset: string;
  language: string;
}): string {
  return `**Writing voice:** ${settings.tone || "authoritative, warm, and specific"}

**Sentence structure:** ${settings.stylePreset === "minimal" ? "Short. Direct. Never more than 20 words." : settings.stylePreset === "luxury" ? "Longer, more lyrical. Let language breathe." : "Mix of short punchy lines and flowing explanatory prose."}

**Language level:** ${settings.stylePreset === "medical" || settings.stylePreset === "corporate" ? "Professional but accessible. No jargon without explanation." : "Assumes an intelligent, engaged reader. Respects their time."}

**Emotional temperature:** ${settings.stylePreset === "gaming" || settings.stylePreset === "startup" ? "High energy. Exclamation points used sparingly for maximum impact." : settings.stylePreset === "luxury" || settings.stylePreset === "minimal" ? "Cool, assured, never excitable." : "Warm confidence. Neither cold nor excitable."}

**Language/locale:** ${settings.language || "English (US)"}. All copy should feel natural and idiomatic in this language.

**What always works:** Specificity over generality. "Reduced checkout time by 60%" beats "improved performance". Name things. Quantify claims. Show evidence.`;
}
