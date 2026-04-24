export type ProjectType = 'wp' | 'fullstack' | 'ai' | 'client' | 'devops' | 'mobile' | 'backend' | 'data' | 'game' | 'other';
export type LocationPref = 'global' | 'project' | 'mix';
export type Priority = 'speed' | 'safety' | 'minimal_diffs' | 'full_file' | 'readability' | 'prod_ready';
export type EditPref = 'patch' | 'full_file' | 'smart';
export type GitAction = 'none' | 'init' | 'existing';
export type TargetPlatform = 'codex' | 'copilot' | 'claude' | 'cursor' | 'jetbrains' | 'antigravity' | 'replit' | 'lovable' | 'genspark' | 'windsurf' | 'aider' | 'qodo' | 'openclaw';

export interface GitOptions {
  action: GitAction;
  commit: boolean;
  commitMessage: string;
  push: boolean;
}

export interface AppConfig {
  projectTypes: ProjectType[];
  platforms: TargetPlatform[];
  location: LocationPref;
  priority: Priority;
  alwaysDo: string[];
  neverDo: string[];
  editPref: EditPref;
  tools: string[];
  testStack: string[];
  wpRules: string[];
  aiRules: string[];
  otherRules: string;
  git: GitOptions;
}

export const INITIAL_CONFIG: AppConfig = {
  projectTypes: [],
  platforms: ['copilot', 'claude', 'cursor', 'antigravity'],
  location: 'mix',
  priority: 'safety',
  alwaysDo: ['run lint', 'run tests', 'summarize changes'],
  neverDo: ['install unexpected packages', 'run destructive commands', 'change env files without asking'],
  editPref: 'smart',
  tools: [],
  testStack: [],
  wpRules: ['Respect plugin architecture', 'Preserve hooks/filters'],
  aiRules: ['Keep provider abstractions clean', 'Avoid hardcoding API keys'],
  otherRules: '',
  git: {
    action: 'none',
    commit: true,
    commitMessage: 'chore(ai): configure Project Archetypes agent instructions',
    push: false,
  }
};
