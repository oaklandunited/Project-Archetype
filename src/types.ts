export type CoderRole = 'frontend' | 'backend' | 'fullstack' | 'devops' | 'data' | 'mobile' | 'ai';
export type SkillLevel = 'junior' | 'mid' | 'senior' | 'staff';
export type CommunicationTone = 'terse' | 'pedagogic' | 'conversational';
export type CommentStyle = 'everything' | 'why_only' | 'none';
export type ErrorStrategy = 'fail_fast' | 'graceful' | 'log_heavy';
export type TargetPlatform = 'codex' | 'copilot' | 'claude' | 'cursor' | 'jetbrains' | 'antigravity' | 'replit' | 'lovable' | 'genspark' | 'windsurf' | 'aider' | 'qodo' | 'openclaw' | 'roo' | 'bolt' | 'continue';

export interface AppConfig {
  // Identity
  coderName: string;
  role: CoderRole;
  
  // Expertise & Persona
  skillLevel: SkillLevel;
  tone: CommunicationTone;
  
  // Preferences
  commentStyle: CommentStyle;
  errorStrategy: ErrorStrategy;
  
  // Stack
  languages: string[];
  frameworks: string[];
  tools: string[];
  
  // Architecture & Conventions
  architecture: string;
  namingConventions: string;
  uiDesignSystem: string;
  commitStandards: string;
  
  // Workflow
  testingPhilosophy: string;
  platforms: TargetPlatform[];
  
  // Custom
  otherRules: string;
}

export const INITIAL_CONFIG: AppConfig = {
  coderName: '',
  role: 'fullstack',
  skillLevel: 'senior',
  tone: 'pedagogic',
  commentStyle: 'why_only',
  errorStrategy: 'fail_fast',
  languages: [],
  frameworks: [],
  tools: [],
  architecture: 'Component-driven architecture, modular separation of concerns.',
  namingConventions: 'camelCase for variables, PascalCase for components, kebab-case for files.',
  uiDesignSystem: 'TailwindCSS, responsive mobile-first design targeting modern browsers.',
  commitStandards: 'Conventional Commits (feat, fix, docs, chore, etc).',
  testingPhilosophy: 'Pragmatic tests focusing on critical paths.',
  platforms: ['cursor', 'claude', 'copilot'],
  otherRules: ''
};
