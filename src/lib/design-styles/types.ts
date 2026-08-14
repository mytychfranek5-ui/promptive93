import type { DesignStyle } from "@/lib/types";

// Complete, opinionated specification for a design style family.
// Every field is a promise the composed prompt will keep — nothing is
// aspirational or fuzzy. If a value belongs here, it ends up in the
// output prompt as either fixed CSS, an explicit rule, or a mandatory
// component the builder AI must implement.
export interface DesignStyleSpec {
  slug: DesignStyle;
  displayName: string;
  tagline: string;
  oneLineDNA: string;
  immediateRecognitionCues: string[];

  referenceGallery: {
    realSites: Array<{ name: string; url: string; why: string }>;
    searchTerms: string[];
  };

  colorSystem: {
    philosophy: string;
    tokens: Array<{ name: string; hex: string; role: string; usage: string }>;
    palettesDontUse: string[];
  };

  typography: {
    philosophy: string;
    display: { family: string; weight: number; tracking: string; case?: string };
    body: { family: string; weight: number; size: string; leading: number };
    mono?: string;
    rules: string[];
  };

  spacing: {
    philosophy: string;
    unit: string;
    sectionPadding: string;
    density: string;
    rules: string[];
  };

  layout: {
    philosophy: string;
    heroPattern: string;
    sectionCompositionRules: string[];
  };

  components: {
    button: string;
    card: string;
    input: string;
    nav: string;
    hero: string;
    footer: string;
  };

  iconography: string;
  illustrations: string;
  imageTreatment: string;
  backgroundTreatment: string;

  animation: {
    philosophy: string;
    easing: string;
    duration: string;
    signatureMotions: string[];
  };

  interactions: {
    cursor: string;
    hover: string;
    scroll: string;
    micro: string[];
  };

  dontDo: string[];
  mustDo: string[];
  commonAIMistakes: Array<{ mistake: string; fix: string }>;

  // Full drop-in CSS starter kit — pasted VERBATIM into the output prompt.
  // Builder AI is instructed to add this to globals.css without modification.
  starterCSS: string;

  // 7-10 specific ornaments/components/interactions that MUST appear on the
  // final page for it to be recognizable as this style. Missing any = failure.
  mandatoryOrnaments: string[];

  designQualityRequirements: string[];
}
