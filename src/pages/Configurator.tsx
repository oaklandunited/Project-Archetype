/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Sparkles, TerminalSquare, AlertTriangle, Workflow } from 'lucide-react';
import { AppConfig, INITIAL_CONFIG } from '../types';
import { Select, CheckboxGroup, TagInput, TextArea } from '../components/FormElements';
import { CodeBlock } from '../components/CodeBlock';
import { generateAgentsContent, GeneratedFile } from '../utils/generator';

type Step = 'identity' | 'expertise' | 'preferences' | 'stack' | 'architecture' | 'result';

export default function Configurator() {
  const [step, setStep] = useState<Step>('identity');
  const [config, setConfig] = useState<AppConfig>(INITIAL_CONFIG);
  const [results, setResults] = useState<GeneratedFile[]>([]);

  const handleGenerate = () => {
    setResults(generateAgentsContent(config));
    setStep('result');
  };

  const currentStepIndex = ['identity', 'expertise', 'preferences', 'stack', 'architecture', 'result'].indexOf(step);

  return (
    <div className="min-h-screen bg-[var(--bg-dark)] lg:overflow-hidden relative flex flex-col lg:grid lg:grid-cols-[320px_1fr]">
      <div className="contents lg:flex lg:flex-col lg:border-r lg:border-[var(--panel-border)] lg:p-10 p-6 flex flex-col justify-between z-10 w-full lg:w-auto h-full">
        <div className="flex-col flex max-lg:mb-10 w-full">
          <header className="mb-0 flex flex-col items-start justify-start text-left w-full">
            <div className="mb-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] flex items-center lg:mb-10 w-full">
              <TerminalSquare size={14} className="mr-2 text-[var(--accent)]" />
              Agentic Discovery / v1.0
            </div>
            <h1 className="hidden lg:block mb-6 lg:mb-10 text-white text-[10px] uppercase tracking-[0.2em] w-full">
              Agent Toolbox Configurator
            </h1>
            <p className="text-xs leading-relaxed text-[var(--text-muted)] w-full block">
              Modern AI coders (Copilot, Claude Code, Cursor) layer instructions by path hierarchy. Your answers will generate a tailored stack of <strong>AGENTS.md</strong>, <strong>copilot-instructions</strong>, and modular <strong>.prompt.md</strong> files.
            </p>
          </header>

          {step !== 'result' && (
            <div className="mt-10 flex lg:flex-col lg:-ml-0 justify-start gap-4 lg:gap-6 flex-wrap">
              {['Identity', 'Expertise', 'Preferences', 'Stack', 'Architecture'].map((label, i) => (
                <div
                  key={i}
                  className={`flex flex-col transition-opacity ${
                    i === currentStepIndex ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <div className="flex items-center whitespace-nowrap">
                    <span className="font-mono text-xs text-[var(--accent)] mr-2">0{i + 1}</span>
                    <span className="text-sm font-semibold uppercase tracking-wider">{label}</span>
                  </div>
                  {i === currentStepIndex && <div className="h-[1px] w-full bg-[var(--accent)] mt-2 hidden lg:block" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="relative p-6 sm:p-12 lg:p-20 overflow-y-auto w-full lg:max-h-screen">
        <header className="mb-10 lg:mb-16">
          <h1 className="text-5xl sm:text-[60px] md:text-[84px] font-black leading-[0.9] tracking-[-0.04em] uppercase m-0">
            {step === 'identity' && <>YOUR<br/><span className="text-[var(--accent)]">IDENTITY</span></>}
            {step === 'expertise' && <>YOUR<br/><span className="text-[var(--accent)]">EXPERTISE</span></>}
            {step === 'preferences' && <>YOUR<br/><span className="text-[var(--accent)]">PREFERENCES</span></>}
            {step === 'stack' && <>YOUR<br/><span className="text-[var(--accent)]">TECH STACK</span></>}
            {step === 'architecture' && <>YOUR<br/><span className="text-[var(--accent)]">ARCHITECTURE</span></>}
            {step === 'result' && <>CONFIG<br/><span className="text-[var(--accent)]">GENERATED</span></>}
          </h1>
        </header>

        <div className="bg-transparent rounded-none border-none p-0 sm:p-0 shadow-none">
          <AnimatePresence mode="wait">
            
            {step === 'identity' && (
              <motion.div
                key="identity"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_01_IDENTITY</span>
                    Who are you?
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">What is your name or alias?</label>
                      <input
                        type="text"
                        value={config.coderName}
                        onChange={(e) => setConfig({ ...config, coderName: e.target.value })}
                        placeholder="e.g. Acid Burn, zero cool, or just Gregg"
                        className="w-full bg-transparent border border-[var(--panel-border)] p-4 text-[var(--text-main)] font-mono text-sm outline-none transition-colors focus:border-[var(--accent)] rounded"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">What is your primary role?</label>
                      <Select
                        options={[
                          { value: 'frontend', label: 'Frontend Engineer', description: 'React, Vue, UI/UX focus' },
                          { value: 'backend', label: 'Backend Engineer', description: 'APIs, Databases, Infrastructure' },
                          { value: 'fullstack', label: 'Fullstack Engineer', description: 'End-to-end development' },
                          { value: 'devops', label: 'DevOps & Cloud', description: 'CI/CD, Kubernetes, AWS' },
                          { value: 'data', label: 'Data / ML Engineer', description: 'Pipelines, Python, AI models' },
                          { value: 'mobile', label: 'Mobile Developer', description: 'iOS, Android, React Native' },
                          { value: 'ai', label: 'AI Engineer', description: 'Agents, Prompt Engineering' },
                        ]}
                        value={config.role}
                        onChange={(v) => setConfig({ ...config, role: v as any })}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-8 border-t border-[var(--panel-border)]">
                  <button
                    onClick={() => setStep('expertise')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'expertise' && (
              <motion.div
                key="expertise"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_02_EXPERTISE</span>
                    Your Expertise & Persona
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">What is your skill level?</label>
                      <Select
                        options={[
                          { value: 'junior', label: 'Junior / Learning', description: 'Explain concepts thoroughly.' },
                          { value: 'mid', label: 'Mid-Level', description: 'Give me standard best practices.' },
                          { value: 'senior', label: 'Senior', description: 'Assume I know the basics. Focus on architecture.' },
                          { value: 'staff', label: 'Staff / Principal', description: 'Hyper-terse. Focus on edge cases and scaling.' },
                        ]}
                        value={config.skillLevel}
                        onChange={(v) => setConfig({ ...config, skillLevel: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">How should the AI communicate with you?</label>
                      <Select
                        options={[
                          { value: 'terse', label: 'Terse & Direct', description: 'Just the code. No apologies, no yapping.' },
                          { value: 'pedagogic', label: 'Pedagogic', description: 'Explain the "why" behind the code.' },
                          { value: 'conversational', label: 'Conversational', description: 'Friendly and collaborative.' },
                        ]}
                        value={config.tone}
                        onChange={(v) => setConfig({ ...config, tone: v as any })}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('identity')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('preferences')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'preferences' && (
              <motion.div
                key="preferences"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_03_PREFERENCES</span>
                    Your Coding Preferences
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">Code Commenting Style</label>
                      <Select
                        options={[
                          { value: 'everything', label: 'Comment Everything', description: 'JSDoc for functions, inline comments for logic.' },
                          { value: 'why_only', label: 'Only "Why"', description: 'Comment only complex logic or reasoning. Code should be self-documenting.' },
                          { value: 'none', label: 'No Comments', description: 'Minimal to no comments unless requested.' },
                        ]}
                        value={config.commentStyle}
                        onChange={(v) => setConfig({ ...config, commentStyle: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Error Handling Strategy</label>
                      <Select
                        options={[
                          { value: 'fail_fast', label: 'Fail Fast', description: 'Throw early with clear, specific error messages.' },
                          { value: 'graceful', label: 'Graceful Degradation', description: 'Try/catch blocks with fallbacks. Never crash.' },
                          { value: 'log_heavy', label: 'Log Heavy', description: 'Extensive logging to monitoring systems.' },
                        ]}
                        value={config.errorStrategy}
                        onChange={(v) => setConfig({ ...config, errorStrategy: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Testing Philosophy</label>
                      <Select
                        options={[
                          { value: 'Pragmatic tests focusing on critical paths.', label: 'Pragmatic', description: 'Test critical paths. Don\'t test trivial UI components.' },
                          { value: 'Strict TDD. 100% code coverage.', label: 'TDD', description: 'Write tests before code. Enforce high coverage.' },
                          { value: 'Rely primarily on manual testing and end-to-end user flows.', label: 'Manual/E2E', description: 'Less unit tests, more high level flows.' },
                        ]}
                        value={config.testingPhilosophy}
                        onChange={(v) => setConfig({ ...config, testingPhilosophy: v.toString() })}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('expertise')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('stack')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'stack' && (
              <motion.div
                key="stack"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_04_STACK</span>
                    Your Tech Stack & Tools
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">Primary Languages</label>
                      <TagInput
                        tags={config.languages}
                        onChange={(v) => setConfig({ ...config, languages: v })}
                        suggestedTags={['TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'Java', 'C#', 'SQL', 'Bash']}
                        placeholder="e.g. TypeScript, Python"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Preferred Frameworks & Libraries</label>
                      <TagInput
                        tags={config.frameworks}
                        onChange={(v) => setConfig({ ...config, frameworks: v })}
                        suggestedTags={['React', 'Next.js', 'Vue', 'Django', 'FastAPI', 'Express', 'TailwindCSS', 'shadcn/ui', 'GraphQL']}
                        placeholder="e.g. React, TailwindCSS, Express"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Preferred Tools (Linters, Test Runners, PMs)</label>
                      <TagInput
                        tags={config.tools}
                        onChange={(v) => setConfig({ ...config, tools: v })}
                        suggestedTags={['pnpm', 'npm', 'yarn', 'bun', 'eslint', 'prettier', 'jest', 'vitest', 'pytest', 'docker', 'git']}
                        placeholder="e.g. pnpm, docker, vitest"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Which AI assistants do you primarily use?</label>
                      <CheckboxGroup
                        options={[
                          { value: 'copilot', label: 'GitHub Copilot' },
                          { value: 'claude', label: 'Claude Code' },
                          { value: 'cursor', label: 'Cursor / Zed' },
                          { value: 'windsurf', label: 'Windsurf' },
                          { value: 'roo', label: 'Roo Code' },
                          { value: 'continue', label: 'Continue.dev' },
                          { value: 'bolt', label: 'Bolt.new' },
                          { value: 'lovable', label: 'Lovable' },
                          { value: 'antigravity', label: 'Anti-Gravity (Google AI)' },
                          { value: 'aider', label: 'Aider' },
                          { value: 'qodo', label: 'Qodo Gen' },
                          { value: 'openclaw', label: 'OpenClaw' },
                          { value: 'replit', label: 'Replit Agent' },
                          { value: 'jetbrains', label: 'JetBrains AI' },
                          { value: 'genspark', label: 'Genspark' },
                          { value: 'codex', label: 'Codex (CLI/Native)' },
                        ]}
                        values={config.platforms || []}
                        onChange={(v) => setConfig({ ...config, platforms: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Any other specific instructions?</label>
                      <TextArea
                        value={config.otherRules}
                        onChange={(v) => setConfig({ ...config, otherRules: v })}
                        placeholder="E.g. Always use function components. Never use semicolons."
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('preferences')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('architecture')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_05_ARCHITECTURE</span>
                    Codebase Architecture & Conventions
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">Architecture Pattern</label>
                      <input
                        type="text"
                        value={config.architecture}
                        onChange={(e) => setConfig({ ...config, architecture: e.target.value })}
                        placeholder="e.g. Next.js App Router, Clean Architecture, Feature-sliced"
                        className="w-full bg-transparent border border-[var(--panel-border)] p-4 text-[var(--text-main)] font-mono text-sm outline-none transition-colors focus:border-[var(--accent)] rounded"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Naming Conventions</label>
                      <input
                        type="text"
                        value={config.namingConventions}
                        onChange={(e) => setConfig({ ...config, namingConventions: e.target.value })}
                        placeholder="e.g. camelCase vars, PascalCase components"
                        className="w-full bg-transparent border border-[var(--panel-border)] p-4 text-[var(--text-main)] font-mono text-sm outline-none transition-colors focus:border-[var(--accent)] rounded"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">UI Design System & Practices</label>
                      <input
                        type="text"
                        value={config.uiDesignSystem}
                        onChange={(e) => setConfig({ ...config, uiDesignSystem: e.target.value })}
                        placeholder="e.g. TailwindCSS, Mobile-first, Shadcn/ui"
                        className="w-full bg-transparent border border-[var(--panel-border)] p-4 text-[var(--text-main)] font-mono text-sm outline-none transition-colors focus:border-[var(--accent)] rounded"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Git Commit Standards</label>
                      <input
                        type="text"
                        value={config.commitStandards}
                        onChange={(e) => setConfig({ ...config, commitStandards: e.target.value })}
                        placeholder="e.g. Conventional Commits"
                        className="w-full bg-transparent border border-[var(--panel-border)] p-4 text-[var(--text-main)] font-mono text-sm outline-none transition-colors focus:border-[var(--accent)] rounded"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('stack')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleGenerate}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Generate Identity Profile
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-2 flex items-center gap-2 text-2xl font-medium tracking-tight text-white">
                    <Sparkles className="text-[var(--accent)]" size={28} />
                    Your Agent Toolbox is Ready
                  </h2>
                  <p className="mb-8 text-[var(--text-muted)]">
                    Save these files in your repository or global config so your AI tools can detect them.
                  </p>
                  
                  <div className="space-y-8">
                    {results.map((file, i) => (
                      <div key={i} className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 px-1">
                          <code className="text-sm text-[var(--accent)] font-semibold">{file.path}</code>
                        </div>
                        <CodeBlock code={file.content} />
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 p-6 border border-[var(--panel-border)] bg-[var(--panel-bg)] rounded flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-white mb-1">Enforce Governance via Repository Sync</h4>
                      <p className="text-sm text-[var(--text-muted)]">Don't copy and paste configurations manually. Commit these directly to your repository.</p>
                    </div>
                    <div className="flex gap-3">
                      <button className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-white px-6 py-2 text-sm font-semibold rounded hover:border-[var(--accent)] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
                        Download ZIP
                      </button>
                      <button className="bg-[#2ea043] border border-[#rgba(240,246,252,0.1)] text-white px-6 py-2 text-sm font-semibold rounded hover:bg-[#2c974b] transition-colors shadow-sm focus-visible:outline-none flex items-center gap-2">
                        <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true" className="fill-current"><path d="M7.177 3.073L9.573.677A.25.25 0 0110 .854v4.792a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zM11 2.5h-1V4h1a1 1 0 011 1v5.628a2.251 2.251 0 101.5 0V5A2.5 2.5 0 0011 2.5zm1 10.25a.75.75 0 111.5 0 .75.75 0 01-1.5 0zM3.75 12a.75.75 0 100 1.5.75.75 0 000-1.5z"></path></svg>
                        Create GitHub PR
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-start pt-8">
                  <button
                    onClick={() => setStep('identity')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Start Over
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
