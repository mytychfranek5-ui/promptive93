import type { ProjectSettings, ProjectAnalysis } from "@/lib/types";
import type { PresetVariables } from "@/lib/presets";

export interface AgentContext {
  settings: ProjectSettings;
  preset: PresetVariables;
  analysis: Partial<ProjectAnalysis>;
}

export interface AgentResult {
  section: string;
  content: string;
  tokens: number;
}

export type AgentFn = (ctx: AgentContext) => AgentResult;

export interface AgentDefinition {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: string;
  color: string;
  run: AgentFn;
}
