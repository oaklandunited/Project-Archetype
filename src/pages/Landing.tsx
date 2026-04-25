import React from 'react';
import { Link } from 'react-router-dom';
import { useTenant } from '../contexts/TenantContext';
import { ShieldCheck, BookOpen, Layers, Bot, Github, ArrowRight, Zap, Code2, Database } from 'lucide-react';

export default function Landing() {
  const { tenant } = useTenant();
  const appName = tenant?.appName || 'Project Archetypes';
  const primaryColor = tenant?.primaryColor || 'var(--accent)';

  return (
    <div className="min-h-full w-full bg-[var(--bg-dark)] text-[var(--text-main)] flex flex-col font-sans selection:bg-[var(--accent)] selection:text-white">
      {/* Navigation */}
      <nav className="w-full border-b border-[var(--panel-border)] bg-[var(--bg-dark)]/80 backdrop-blur-sm sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
           {tenant?.logoUrl ? (
             <img src={tenant.logoUrl} alt="Logo" className="h-6" />
           ) : (
             <Bot size={24} className="text-[var(--accent)]" aria-hidden="true" />
           )}
           <span className="font-bold tracking-wide text-sm">{appName}</span>
        </div>
        <div className="flex items-center gap-4">
           <Link to="/app" className="text-sm font-medium text-[var(--text-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded p-1">Login</Link>
           <Link to="/app" className="px-5 py-2 text-sm font-semibold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] rounded uppercase tracking-wider text-xs">
             Onboarding
           </Link>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-20 flex flex-col items-center">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--panel-bg)] border border-[var(--panel-border)] rounded-full text-xs font-semibold text-[var(--text-muted)] mb-8 shadow-sm">
                <Zap size={14} className="text-[var(--accent)]" aria-hidden="true" />
                <span>AGENTS.md Compatible</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 text-white uppercase">
                Standardize how AI writes code <br />
                <span className="text-[var(--accent)]">across every repo</span>
              </h1>
              <p className="text-lg md:text-xl text-[var(--text-muted)] mb-10 max-w-xl leading-relaxed">
                The AI Engineering Control Plane. Govern multi-tool AI coding with versioning, context scoping, and repo sync. Stop bad AI commits before they happen.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
                <Link to="/app" className="flex items-center justify-center gap-2 px-10 py-4 text-sm font-black text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all transform hover:-translate-y-1 shadow-[0_10px_30px_-10px_var(--accent)] border border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] rounded font-mono uppercase tracking-widest">
                  Start Onboarding <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <a href="mailto:demo@projectarchetypes.com" className="flex items-center justify-center gap-2 px-10 py-4 text-sm font-bold text-white bg-[var(--panel-bg)] hover:bg-[#202730] border border-[var(--panel-border)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded font-mono uppercase tracking-widest">
                  Book a Demo
                </a>
              </div>
            </div>

            {/* CSS Mockup side */}
            <div className="relative w-full h-[500px] border border-[var(--panel-border)] rounded-xl bg-[#0d1117] shadow-2xl overflow-hidden hidden lg:flex flex-col">
              {/* Window Header */}
              <div className="h-10 bg-[#161b22] border-b border-[var(--panel-border)] flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                <div className="mx-auto text-xs font-mono text-[var(--text-muted)]">governance-dashboard.tsx</div>
              </div>
              {/* Editor Body */}
              <div className="flex-1 p-6 flex flex-col gap-4 relative overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[var(--accent)]/10 blur-[80px] rounded-full pointer-events-none"></div>
                
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[var(--accent)]/20 rounded border border-[var(--accent)]/30"><Bot size={16} className="text-[var(--accent)]"/></div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-0.5">Active Agent Rule</h4>
                    <p className="text-xs text-[var(--text-muted)] font-mono">/src/api/auth.tsx</p>
                  </div>
                  <div className="ml-auto px-2 py-1 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-mono rounded">Active</div>
                </div>

                <div className="mt-4 border border-[var(--panel-border)] rounded bg-[#161b22] p-4 text-xs font-mono leading-relaxed space-y-2 relative shadow-lg">
                  <div className="text-[var(--text-muted)]">// Security Governance Core</div>
                  <div><span className="text-pink-400">export</span> <span className="text-blue-400">const</span> <span className="text-yellow-200">SupabaseAuthRules</span> <span className="text-blue-400">=</span> {'{'}</div>
                  <div className="pl-4"><span className="text-blue-300">enforceRLS</span>: <span className="text-orange-300">true</span>,</div>
                  <div className="pl-4"><span className="text-blue-300">preventClientSideMutations</span>: <span className="text-orange-300">true</span>,</div>
                  <div className="pl-4"><span className="text-blue-300">requiredHeaders</span>: [<span className="text-green-300">'Authoriza...</span></div>
                  <div className="absolute bottom-0 right-0 w-full h-12 bg-gradient-to-t from-[#161b22] to-transparent"></div>
                </div>

                <div className="mt-auto flex justify-between pt-4 border-t border-[var(--panel-border)]">
                   <div className="flex gap-4 font-mono text-[10px] text-[var(--text-muted)]">
                     <span className="flex items-center gap-1"><ShieldCheck size={12}/> PASSING</span>
                     <span className="flex items-center gap-1"><Github size={12}/> SYNCED</span>
                   </div>
                   <div className="font-mono text-[10px] text-[var(--accent)]">
                     AGENTS.md V2.4
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Partner/Trust Strip */}
          <div className="w-full border-t border-b border-[var(--panel-border)] py-10 mb-32 flex flex-col items-center opacity-80">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--text-muted)] mb-8">Generated rules compatible with</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Just textual representations for logos using fonts since we don't have SVGs */}
               <div className="text-xl font-black tracking-tighter">CURSOR</div>
               <div className="text-xl font-serif italic font-bold">Claude Code</div>
               <div className="text-xl font-bold font-mono">Copilot</div>
               <div className="text-xl font-extrabold tracking-tight">Winds<span className="text-blue-500">urf</span></div>
               <div className="text-xl font-black font-sans">AIDER</div>
            </div>
          </div>
        </section>

        {/* The Problem / Solution Section */}
        <section className="w-full mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">LLMs don't know your architecture.</h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-lg leading-relaxed">
              Without a control plane, every developer writes their own AI instructions. Which leads to inconsistent security patterns, wrong library choices, and wasted context windows.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* The Old Way */}
            <div className="bg-[#1e1e1e] border border-red-500/20 p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50"></div>
              <h3 className="text-lg font-bold text-red-400 mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                Ad-Hoc Prompts (The Old Way)
              </h3>
              <ul className="space-y-4 text-sm text-[var(--text-muted)]">
                <li className="flex items-start gap-3"><span className="text-red-400">✕</span> Manually copy-pasting rules into every new chat</li>
                <li className="flex items-start gap-3"><span className="text-red-400">✕</span> Giant `cursorrules` files that bloat context windows</li>
                <li className="flex items-start gap-3"><span className="text-red-400">✕</span> Junior devs using outdated auth patterns</li>
                <li className="flex items-start gap-3"><span className="text-red-400">✕</span> No way to update rules across 50+ repositories at once</li>
              </ul>
            </div>

            {/* The New Way */}
            <div className="bg-[var(--panel-bg)] border border-[var(--accent)]/50 p-8 rounded-2xl relative overflow-hidden shadow-[0_0_30px_-15px_var(--accent)]">
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--accent)]"></div>
              <h3 className="text-lg font-bold text-[var(--text-main)] mb-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"></div>
                Project Archetypes (The Control Plane)
              </h3>
              <ul className="space-y-4 text-sm text-[var(--text-muted)]">
                <li className="flex items-start gap-3"><span className="text-[var(--accent)]">✓</span> Centralized rule management exported via GitHub PRs</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)]">✓</span> Directory-scoped context (UI rules for `/src/ui`, API rules for `/lib`)</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)]">✓</span> Shared, version-controlled playbooks for the whole org</li>
                <li className="flex items-start gap-3"><span className="text-[var(--accent)]">✓</span> Supports Cursor, Windsurf, Claude Code, and Copilot formats automatically</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Features / Value Props */}
        <section id="features" className="w-full mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Built for real AI coding workflows</h2>
            <p className="text-[var(--text-muted)] max-w-xl mx-auto text-lg">Everything you need to turn tribal knowledge into structured tool inputs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-all transform hover:-translate-y-1 rounded-xl shadow-sm">
              <BookOpen size={32} className="text-[var(--accent)] mb-6" />
              <h3 className="text-xl font-bold tracking-tight mb-3">Agent Onboarding</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Guide teams through stack, architecture, conventions, testing style, and coding preferences to generate consistent instruction files from a structured workflow instead of ad hoc prompt writing.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-all transform hover:-translate-y-1 rounded-xl shadow-sm">
               <Layers size={32} className="text-[var(--accent)] mb-6" />
               <h3 className="text-xl font-bold tracking-tight mb-3">Multi-tool Generation</h3>
               <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                 Export the right format for Cursor, Claude Code, Copilot, Aider, OpenClaw, Windsurf, and other tools from one shared source of truth.
               </p>
            </div>
            {/* Feature 3 */}
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-all transform hover:-translate-y-1 rounded-xl shadow-sm">
               <Code2 size={32} className="text-[var(--accent)] mb-6" />
               <h3 className="text-xl font-bold tracking-tight mb-3">Skill Builder</h3>
               <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                 Create modular skills like Supabase Auth Security, React performance guidelines, or agency-specific delivery standards that can be reused across projects.
               </p>
            </div>
            {/* Feature 4 */}
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-all transform hover:-translate-y-1 rounded-xl shadow-sm">
               <Database size={32} className="text-[var(--accent)] mb-6" />
               <h3 className="text-xl font-bold tracking-tight mb-3">Context Scoping</h3>
               <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                 Assign rules to directories or work areas so frontend rules load in frontend code and backend rules load in backend code, reducing context bloat.
               </p>
            </div>
             {/* Feature 5 */}
             <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-all transform hover:-translate-y-1 rounded-xl shadow-sm">
               <ShieldCheck size={32} className="text-[var(--accent)] mb-6" />
               <h3 className="text-xl font-bold tracking-tight mb-3">Governance and Sync</h3>
               <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                 Move from static file generation toward tracked versions, repo sync, and governed updates so standards stay current over time through automated PR paths.
               </p>
            </div>
            {/* Feature 6 */}
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-all transform hover:-translate-y-1 rounded-xl shadow-sm opacity-60">
               <Github size={32} className="text-[var(--text-muted)] mb-6" />
               <h3 className="text-xl font-bold tracking-tight mb-3 text-[var(--text-muted)]">CI/CD Enforcement (Beta)</h3>
               <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                 Run architecture tests alongside your linting steps to verify that human and AI developers conform to Archetype standards in every PR.
               </p>
            </div>
          </div>
        </section>

        {/* Audiences */}
        <section className="w-full mb-32 border-t border-[var(--panel-border)] pt-20">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">Who it's for</h2>
             <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-lg leading-relaxed">
               Different teams, same underlying problem. Select the implementation path that fits your organizational needs.
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Agencies */}
            <div className="border border-[var(--panel-border)] bg-[var(--bg-dark)] rounded-2xl p-8 flex flex-col">
              <h3 className="text-2xl font-bold mb-4">Agencies</h3>
              <p className="text-sm text-[var(--text-muted)] mb-8 flex-1">
                Standardize AI workflows across clients, junior developers, and delivery teams. Give your contractors strict structural guardrails and onboard new client accounts instantly.
              </p>
            </div>

            {/* Product Teams */}
            <div className="border border-[var(--accent)] bg-[var(--panel-bg)] shadow-[0_0_30px_-15px_var(--accent)] rounded-2xl p-8 flex flex-col transform md:-translate-y-4">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"></div>
                 Product Teams
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-8 flex-1">
                Reuse working standards across repos instead of reauthoring prompts each time. Ensure new features are built using approved component libraries and state management patterns.
              </p>
            </div>

            {/* Enterprise */}
            <div className="border border-[var(--panel-border)] bg-[var(--bg-dark)] rounded-2xl p-8 flex flex-col">
              <h3 className="text-2xl font-bold mb-4">Engineering Leads</h3>
              <p className="text-sm text-[var(--text-muted)] mb-8 flex-1">
                Keep AI output rigidly aligned with your architecture and review expectations. Block the usage of unapproved OSS libraries and enforce strict auth logic natively.
              </p>
            </div>
          </div>
        </section>

        {/* Proof/Callout Section */}
        <section className="w-full mb-32 bg-[var(--accent)] text-[#000] rounded-3xl p-12 lg:p-20 relative overflow-hidden shadow-[0_0_40px_-20px_var(--accent)]">
           <div className="absolute top-0 right-0 w-1/2 h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, black 2px, transparent 2px)', backgroundSize: '16px 16px' }}></div>
           
           <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight">What changes after adoption</h2>
               <p className="text-lg opacity-80 font-medium max-w-sm">When your AI rules stop living in shared Notion docs and start living in a control plane.</p>
             </div>
             
             <div className="space-y-4 font-bold text-lg cursor-default">
               <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors">
                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[var(--accent)]">✓</div>
                 <span>Fewer repeated prompt rewrites.</span>
               </div>
               <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors">
                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[var(--accent)]">✓</div>
                 <span>More consistent AI-generated code across repos and tools.</span>
               </div>
               <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors">
                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[var(--accent)]">✓</div>
                 <span>Clearer standards for junior developers and contractors.</span>
               </div>
               <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors">
                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[var(--accent)]">✓</div>
                 <span>A path from prompt files to governed lifecycle management.</span>
               </div>
             </div>
           </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full mb-32 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-6">
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 rounded-xl">
              <h4 className="text-xl font-bold mb-3">What does Project Archetypes replace?</h4>
              <p className="text-[var(--text-muted)] leading-relaxed">It replaces scattered prompt snippets, repo-specific instruction rewrites, and one-off setup work with a centralized rules workflow.</p>
            </div>
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 rounded-xl">
              <h4 className="text-xl font-bold mb-3">Is this for solo developers or teams?</h4>
              <p className="text-[var(--text-muted)] leading-relaxed">Both, but the clearest value is for agencies and small teams managing multiple repos, clients, or AI tools. That is also where governance and reuse become more important than one-time generation.</p>
            </div>
            <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 rounded-xl">
              <h4 className="text-xl font-bold mb-3">Why not just write `.cursorrules` manually?</h4>
              <p className="text-[var(--text-muted)] leading-relaxed">Manual files work until you need consistency across tools, repos, and contributors. Centralized standards become more valuable as workflows spread across multiple coding assistants and projects.</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full relative overflow-hidden bg-[var(--panel-bg)] border border-[var(--panel-border)] p-12 lg:p-24 flex flex-col items-center text-center rounded-3xl shadow-2xl mt-16 mb-16">
          {/* Background effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent)]/5 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          <Bot size={56} className="text-[var(--accent)] mb-8 relative z-10" aria-hidden="true" />
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 relative z-10 text-white">Scale AI Coding Safely</h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto mb-12 text-lg md:text-xl relative z-10 leading-relaxed">
            Don't leave your codebase architecture to chance. Join engineering teams standardizing their AI prompts, instructions, and context loading with {appName}.
          </p>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <Link to="/app" className="px-12 py-5 text-sm font-black text-[#000] bg-white hover:bg-gray-100 shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] transition-all transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--panel-bg)] rounded uppercase tracking-widest font-mono">
               Create Free Playbook
            </Link>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-[var(--panel-border)] py-8 px-6 text-center text-sm text-[var(--text-muted)]">
        &copy; {new Date().getFullYear()} {appName}. Powered by Project Archetypes infrastructure.
      </footer>
    </div>
  );
}
