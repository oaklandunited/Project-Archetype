/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Sparkles, TerminalSquare, AlertTriangle, Workflow } from 'lucide-react';
import { AppConfig, INITIAL_CONFIG } from '../types';
import { RadioGroup, CheckboxGroup, TagInput, TextArea } from '../components/FormElements';
import { CodeBlock } from '../components/CodeBlock';
import { generateAgentsContent, GeneratedFile } from '../utils/generator';

type Step = 'projects' | 'behaviors' | 'boundaries' | 'specialized' | 'git' | 'result';

export default function Configurator() {
  const [step, setStep] = useState<Step>('projects');
  const [config, setConfig] = useState<AppConfig>(INITIAL_CONFIG);
  const [results, setResults] = useState<GeneratedFile[]>([]);

  const handleGenerate = () => {
    setResults(generateAgentsContent(config));
    setStep('result');
  };

  const currentStepIndex = ['projects', 'behaviors', 'boundaries', 'specialized', 'git', 'result'].indexOf(step);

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
              {['Project Archetypes', 'Agent Behaviors', 'Guardrails', 'Specialized Rules', 'Git Options'].map((label, i) => (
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
            {step === 'projects' && <>PROJECT<br/><span className="text-[var(--accent)]">ARCHETYPES</span></>}
            {step === 'behaviors' && <>AGENT<br/><span className="text-[var(--accent)]">BEHAVIORS</span></>}
            {step === 'boundaries' && <>SYSTEM<br/><span className="text-[var(--accent)]">BOUNDARIES</span></>}
            {step === 'specialized' && <>SPECIAL<br/><span className="text-[var(--accent)]">RULES</span></>}
            {step === 'git' && <>VERSION<br/><span className="text-[var(--accent)]">CONTROL</span></>}
            {step === 'result' && <>CONFIG<br/><span className="text-[var(--accent)]">GENERATED</span></>}
          </h1>
        </header>

        <div className="bg-transparent rounded-none border-none p-0 sm:p-0 shadow-none">
          <AnimatePresence mode="wait">
            
            {step === 'projects' && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_01_PROJECTS</span>
                    What are the main kinds of projects you build?
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">Which AI agents/platforms do you use?</label>
                      <CheckboxGroup
                        options={[
                          { value: 'codex', label: 'Codex (CLI/Native)' },
                          { value: 'copilot', label: 'GitHub Copilot' },
                          { value: 'claude', label: 'Claude Code' },
                          { value: 'cursor', label: 'Cursor / Zed' },
                          { value: 'windsurf', label: 'Windsurf' },
                          { value: 'jetbrains', label: 'JetBrains AI' },
                          { value: 'antigravity', label: 'Anti-Gravity (Google AI)' },
                          { value: 'replit', label: 'Replit Agent' },
                          { value: 'lovable', label: 'Lovable' },
                          { value: 'genspark', label: 'Genspark' },
                          { value: 'aider', label: 'Aider / Cline' },
                          { value: 'qodo', label: 'Qodo Gen' },
                          { value: 'openclaw', label: 'OpenClaw' },
                        ]}
                        values={config.platforms || []}
                        onChange={(v) => setConfig({ ...config, platforms: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">What are the main kinds of projects you build?</label>
                      <CheckboxGroup
                        options={[
                          { value: 'fullstack', label: 'Full-stack web apps' },
                          { value: 'backend', label: 'API / Microservices' },
                          { value: 'mobile', label: 'Mobile Apps (React Native/Flutter)' },
                          { value: 'ai', label: 'AI/Automation Agents' },
                          { value: 'data', label: 'Data Science / ML' },
                          { value: 'game', label: 'Game Development' },
                          { value: 'wp', label: 'WordPress plugins/themes' },
                          { value: 'client', label: 'Client marketing sites' },
                          { value: 'devops', label: 'DevOps/server' },
                          { value: 'other', label: 'Other/Misc' },
                        ]}
                        values={config.projectTypes}
                        onChange={(v) => setConfig({ ...config, projectTypes: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Preferred tools & package managers</label>
                      <TagInput
                        tags={config.tools}
                        onChange={(v) => setConfig({ ...config, tools: v })}
                        suggestedTags={['npm', 'pnpm', 'yarn', 'bun', 'composer', 'wp-cli', 'docker-compose', 'uv', 'pip', 'poetry']}
                        placeholder="e.g. pnpm, docker-compose"
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Standard test/lint commands</label>
                      <TagInput
                        tags={config.testStack}
                        onChange={(v) => setConfig({ ...config, testStack: v })}
                        suggestedTags={['npm run lint', 'npm test', 'pnpm typecheck', 'eslint', 'phpcs', 'vitest']}
                        placeholder="e.g. npm run lint"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-8 border-t border-[var(--panel-border)]">
                  <button
                    onClick={() => setStep('behaviors')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'behaviors' && (
              <motion.div
                key="behaviors"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_02_BEHAVIORS</span>
                    How should the agent behave?
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">Where should your rules live?</label>
                      <RadioGroup
                        options={[
                          { value: 'global', label: 'Mostly Global', description: 'Apply everything universally via AGENTS.md' },
                          { value: 'project', label: 'Mostly Per-Project', description: 'Isolate instructions inside each specific project repository' },
                          { value: 'mix', label: 'A Mix of Both', description: 'Universal habits globally, overrides locally' },
                        ]}
                        value={config.location}
                        onChange={(v) => setConfig({ ...config, location: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">When the AI edits code, optimize for:</label>
                      <RadioGroup
                        options={[
                          { value: 'speed', label: 'Speed' },
                          { value: 'safety', label: 'Safety & Predictability' },
                          { value: 'minimal_diffs', label: 'Minimal Diffs' },
                          { value: 'full_file', label: 'Full File Rewrites' },
                          { value: 'readability', label: 'Readability / Maintainability' },
                          { value: 'prod_ready', label: 'Production Readiness' },
                        ]}
                        value={config.priority}
                        onChange={(v) => setConfig({ ...config, priority: v as any })}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Editing Strategy (Patch vs Full-file)</label>
                      <RadioGroup
                        options={[
                          { value: 'patch', label: 'Always Patch', description: 'Minimal file diffs across all files to save context window' },
                          { value: 'full_file', label: 'Always Complete File', description: 'Never output partial patches to prevent copy-paste errors' },
                          { value: 'smart', label: 'Smart Context', description: 'Full output for JSON/Config, patches for code' },
                        ]}
                        value={config.editPref}
                        onChange={(v) => setConfig({ ...config, editPref: v as any })}
                      />
                    </div>
                  </div>
                </div>
                    <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('projects')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('boundaries')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'boundaries' && (
              <motion.div
                key="boundaries"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_03_BOUNDARIES</span>
                    Guardrails & Boundaries
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">Always do before finishing work</label>
                      <p className="mb-3 text-sm text-[var(--text-muted)]">Instruct the agent what checks to perform before completing a task.</p>
                      <TagInput
                        tags={config.alwaysDo}
                        onChange={(v) => setConfig({ ...config, alwaysDo: v })}
                        suggestedTags={['run tests', 'run lint', 'summarize changes', 'ask before installing deps', 'verify types']}
                      />
                    </div>
                    <div>
                      <label className="mb-3 block font-medium">Never do without asking first</label>
                      <p className="mb-3 text-sm text-[var(--text-muted)]">Establish hard limits on what the agent can modify automatically.</p>
                      <TagInput
                        tags={config.neverDo}
                        onChange={(v) => setConfig({ ...config, neverDo: v })}
                        suggestedTags={['install packages', 'change env files', 'alter deployment config', 'run destructive commands', 'update WP database']}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('behaviors')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('specialized')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'specialized' && (
              <motion.div
                key="specialized"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_04_SPECIALIZED</span>
                    Specialized Rules
                  </h2>
                  <div className="space-y-6">
                    {(config.projectTypes.length === 0 || config.projectTypes.includes('wp')) && (
                      <div>
                        <label className="mb-3 block font-medium">WordPress specific rules</label>
                        <TagInput
                          tags={config.wpRules}
                          onChange={(v) => setConfig({ ...config, wpRules: v })}
                          suggestedTags={['Respect plugin architecture', 'Avoid editing vendor files', 'Preserve hooks/filters', 'Follow WP standards']}
                        />
                      </div>
                    )}
                    
                    {(config.projectTypes.length === 0 || config.projectTypes.includes('ai')) && (
                      <div>
                        <label className="mb-3 block font-medium">AI/Agent specific rules</label>
                        <TagInput
                          tags={config.aiRules}
                          onChange={(v) => setConfig({ ...config, aiRules: v })}
                          suggestedTags={['Prefer .env.example updates', 'Keep providers clean', 'Do not hardcode API Keys', 'Log clearly']}
                        />
                      </div>
                    )}

                    <div>
                      <label className="mb-3 block font-medium">Anything else?</label>
                      <TextArea
                        value={config.otherRules}
                        onChange={(v) => setConfig({ ...config, otherRules: v })}
                        placeholder="Add any other unhandled instructions here..."
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('boundaries')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep('git')}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Next Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'git' && (
              <motion.div
                key="git"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="mb-10 text-2xl font-light text-white">
                    <span className="font-mono text-xs text-[var(--accent)] mb-4 block uppercase tracking-widest">// STEP_05_GIT</span>
                    Git Repository Integration
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-3 block font-medium">Git Integration Preference</label>
                      <RadioGroup
                        options={[
                          { value: 'none', label: 'Do not generate Git commands', description: 'Just give me the files' },
                          { value: 'existing', label: 'Add to an existing repository', description: 'Staging and committing in an existing project' },
                          { value: 'init', label: 'Initialize a new repository', description: 'Create a new .git folder here' },
                        ]}
                        value={config.git.action}
                        onChange={(v) => setConfig({
                          ...config,
                          git: { ...config.git, action: v as any }
                        })}
                      />
                    </div>
                    
                    {config.git.action !== 'none' && (
                      <>
                        <div>
                          <label className="flex items-center space-x-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={config.git.commit}
                              onChange={(e) => setConfig({
                                ...config,
                                git: { ...config.git, commit: e.target.checked }
                              })}
                              className="accent-[var(--accent)] w-5 h-5"
                            />
                            <span className="font-medium text-white">Stage and commit files automatically</span>
                          </label>
                        </div>
                        
                        {config.git.commit && (
                          <div>
                            <label className="mb-3 block font-medium">Commit Message</label>
                            <input
                              type="text"
                              value={config.git.commitMessage}
                              onChange={(e) => setConfig({
                                ...config,
                                git: { ...config.git, commitMessage: e.target.value }
                              })}
                              className="w-full bg-transparent border border-[var(--panel-border)] p-3 text-[var(--text-main)] font-mono text-sm outline-none transition-colors focus:border-[var(--accent)]"
                              placeholder="e.g. chore(ai): update agent instructions"
                            />
                          </div>
                        )}

                        <div>
                          <label className="flex items-center space-x-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={config.git.push}
                              onChange={(e) => setConfig({
                                ...config,
                                git: { ...config.git, push: e.target.checked }
                              })}
                              className="accent-[var(--accent)] w-5 h-5"
                            />
                            <span className="font-medium text-white">Push to remote branch</span>
                          </label>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep('specialized')}
                    className="bg-[var(--panel-bg)] border border-[var(--panel-border)] text-[var(--text-muted)] px-8 py-3 text-sm font-semibold rounded hover:text-white hover:border-[var(--accent)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleGenerate}
                    className="bg-[var(--accent)] border-none text-white px-12 py-3 text-sm font-semibold rounded hover:bg-[var(--accent-hover)] transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] shadow-sm"
                  >
                    Generate Files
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
                </div>

                <div className="flex justify-start pt-8">
                  <button
                    onClick={() => setStep('projects')}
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
