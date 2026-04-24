import React from 'react';
import { Link } from 'react-router-dom';
import { useTenant } from '../contexts/TenantContext';
import { ShieldCheck, BookOpen, Layers, Bot, Github, ArrowRight, Zap, Code2, Database } from 'lucide-react';

export default function Landing() {
  const { tenant } = useTenant();
  const appName = tenant?.appName || 'Project Archetypes';
  const primaryColor = tenant?.primaryColor || '#0f0';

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
           <Link to="/app" className="text-sm font-medium text-[var(--text-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded p-1">Open App</Link>
           <Link to="/app" className="px-5 py-2 text-sm font-semibold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] rounded">
             Get Started
           </Link>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-20 flex flex-col items-center">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto mb-32">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--panel-bg)] border border-[var(--panel-border)] rounded-full text-xs font-semibold text-[var(--text-muted)] mb-8 shadow-sm">
            <Zap size={14} className="text-[var(--accent)]" aria-hidden="true" />
            <span>AGENTS.md Compatible</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
            The Rules Engine <br />
            <span className="text-[var(--accent)]">For AI Agents</span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--text-muted)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Standardize how your AI assistants write, structure, and deploy code. {appName} is a multi-tenant platform for generating, managing, and enforcing codebase intelligence via `.cursorrules`, `AGENTS.md`, and more.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/app" className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] rounded">
              Start Building <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href="#features" className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-[var(--text-main)] border border-[var(--panel-border)] bg-[var(--panel-bg)] hover:bg-[var(--panel-border)] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded">
              Explore Platform
            </a>
          </div>
        </section>

        {/* Features / Value Props */}
        <section id="features" className="w-full mb-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-colors rounded-xl shadow-sm">
            <BookOpen size={32} className="text-[var(--accent)] mb-6" />
            <h3 className="text-xl font-bold tracking-tight mb-3">Living Documentation</h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Ditch the generic instructions. Use our configurator to generate highly specialized rules tailored to your exact stack and methodologies.
            </p>
          </div>
          <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-colors rounded-xl shadow-sm">
             <Layers size={32} className="text-[var(--accent)] mb-6" />
             <h3 className="text-xl font-bold tracking-tight mb-3">Multi-Agent Support</h3>
             <p className="text-sm text-[var(--text-muted)] leading-relaxed">
               One source of truth, compiled to `.cursorrules`, `.aider.conf.yml`, `.qodo/instructions`, and `AGENTS.md`. Built for heterogenous AI workflows.
             </p>
          </div>
          <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-colors rounded-xl shadow-sm">
             <ShieldCheck size={32} className="text-[var(--accent)] mb-6" />
             <h3 className="text-xl font-bold tracking-tight mb-3">White-Label Ready</h3>
             <p className="text-sm text-[var(--text-muted)] leading-relaxed">
               Super admins can rebrand the dashboard to provide tailored internal tooling for their enterprise engineering teams or agency clients.
             </p>
          </div>
          <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-colors rounded-xl shadow-sm">
             <Github size={32} className="text-[var(--accent)] mb-6" />
             <h3 className="text-xl font-bold tracking-tight mb-3">GitHub Gist Sync</h3>
             <p className="text-sm text-[var(--text-muted)] leading-relaxed">
               Instantly publish your specialized Agent Skills to GitHub Gists. Share logic, best practices, and recipes directly with the open-source community.
             </p>
          </div>
           <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-colors rounded-xl shadow-sm">
             <Database size={32} className="text-[var(--accent)] mb-6" />
             <h3 className="text-xl font-bold tracking-tight mb-3">Skill Modules</h3>
             <p className="text-sm text-[var(--text-muted)] leading-relaxed">
               Build reusable component schemas. Tell your agent exactly how to use Stripe, Supabase, or custom auth without writing prompts.
             </p>
          </div>
          <div className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 flex flex-col items-start hover:border-[var(--text-muted)] transition-colors rounded-xl shadow-sm">
             <Code2 size={32} className="text-[var(--accent)] mb-6" />
             <h3 className="text-xl font-bold tracking-tight mb-3">Copilot & Cloud</h3>
             <p className="text-sm text-[var(--text-muted)] leading-relaxed">
               Designed for localized IDEs (Cursor, Windsurf) as well as cloud-native agents (Lovable, Genspark, Google Anti-Gravity).
             </p>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full bg-[var(--panel-bg)] border border-[var(--panel-border)] p-12 lg:p-20 flex flex-col items-center text-center rounded-2xl shadow-sm">
          <Bot size={48} className="text-[var(--accent)] mb-6" aria-hidden="true" />
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">Stop Repeating Yourself</h2>
          <p className="text-[var(--text-muted)] max-w-xl mx-auto mb-10 text-lg">
            Automate the context loading phase. {appName} generates the rules that govern your AI's behavior in seconds.
          </p>
          <Link to="/app" className="px-10 py-5 text-sm font-bold text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--panel-bg)] rounded-md">
             Launch Configurator
          </Link>
        </section>
      </main>

      <footer className="w-full border-t border-[var(--panel-border)] py-8 px-6 text-center text-sm text-[var(--text-muted)]">
        &copy; {new Date().getFullYear()} {appName}. Powered by Project Archetypes infrastructure.
      </footer>
    </div>
  );
}
