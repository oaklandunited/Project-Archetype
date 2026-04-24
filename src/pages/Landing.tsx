import React from 'react';
import { Link } from 'react-router-dom';
import { useTenant } from '../contexts/TenantContext';
import { ShieldCheck, BookOpen, Layers, Bot, Github, ArrowRight, Zap, Code2, Database } from 'lucide-react';

export default function Landing() {
  const { tenant } = useTenant();
  const appName = tenant?.appName || 'Project Archetypes';
  const primaryColor = tenant?.primaryColor || '#0f0';

  return (
    <div className="min-h-full w-full bg-[#050505] text-white flex flex-col font-mono selection:bg-[#0f0] selection:text-black">
      {/* Navigation */}
      <nav className="w-full border-b border-[#222] bg-[#000]/80 backdrop-blur-sm sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
           {tenant?.logoUrl ? (
             <img src={tenant.logoUrl} alt="Logo" className="h-6" />
           ) : (
             <Bot size={24} style={{ color: primaryColor }} />
           )}
           <span className="font-bold uppercase tracking-widest text-sm">{appName}</span>
        </div>
        <div className="flex items-center gap-4">
           <Link to="/app" className="text-xs uppercase tracking-widest text-[#888] hover:text-white transition-colors">Open App</Link>
           <Link to="/app" className="px-5 py-2 text-[10px] font-black uppercase tracking-widest text-black transition-transform hover:scale-105" style={{ backgroundColor: primaryColor }}>
             Get Started
           </Link>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-20 flex flex-col items-center">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto mb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#222] rounded-full text-[10px] uppercase tracking-widest text-[#aaa] mb-8">
            <Zap size={12} style={{ color: primaryColor }} />
            <span>AGENTS.md Compatible</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
            The Rules Engine <br />
            <span style={{ color: primaryColor }}>For AI Agents</span>
          </h1>
          <p className="text-lg md:text-xl text-[#888] mb-10 max-w-2xl mx-auto leading-relaxed">
            Standardize how your AI assistants write, structure, and deploy code. {appName} is a multi-tenant platform for generating, managing, and enforcing codebase intelligence via `.cursorrules`, `AGENTS.md`, and more.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/app" className="flex items-center gap-2 px-8 py-4 text-xs font-black uppercase tracking-widest text-black transition-transform hover:scale-105" style={{ backgroundColor: primaryColor }}>
              Start Building <ArrowRight size={16} />
            </Link>
            <a href="#features" className="flex items-center gap-2 px-8 py-4 text-xs font-black uppercase tracking-widest text-white border border-[#333] hover:bg-[#111] transition-colors">
              Explore Platform
            </a>
          </div>
        </section>

        {/* Features / Value Props */}
        <section id="features" className="w-full mb-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#0a0a0a] border border-[#222] p-8 flex flex-col items-start hover:border-[#444] transition-colors">
            <BookOpen size={32} style={{ color: primaryColor }} className="mb-6" />
            <h3 className="text-lg font-bold uppercase tracking-tight mb-3">Living Documentation</h3>
            <p className="text-sm text-[#888] leading-relaxed">
              Ditch the generic instructions. Use our configurator to generate highly specialized rules tailored to your exact stack and methodologies.
            </p>
          </div>
          <div className="bg-[#0a0a0a] border border-[#222] p-8 flex flex-col items-start hover:border-[#444] transition-colors">
             <Layers size={32} style={{ color: primaryColor }} className="mb-6" />
             <h3 className="text-lg font-bold uppercase tracking-tight mb-3">Multi-Agent Support</h3>
             <p className="text-sm text-[#888] leading-relaxed">
               One source of truth, compiled to `.cursorrules`, `.aider.conf.yml`, `.qodo/instructions`, and `AGENTS.md`. Built for heterogenous AI workflows.
             </p>
          </div>
          <div className="bg-[#0a0a0a] border border-[#222] p-8 flex flex-col items-start hover:border-[#444] transition-colors">
             <ShieldCheck size={32} style={{ color: primaryColor }} className="mb-6" />
             <h3 className="text-lg font-bold uppercase tracking-tight mb-3">White-Label Ready</h3>
             <p className="text-sm text-[#888] leading-relaxed">
               Super admins can rebrand the dashboard to provide tailored internal tooling for their enterprise engineering teams or agency clients.
             </p>
          </div>
          <div className="bg-[#0a0a0a] border border-[#222] p-8 flex flex-col items-start hover:border-[#444] transition-colors">
             <Github size={32} style={{ color: primaryColor }} className="mb-6" />
             <h3 className="text-lg font-bold uppercase tracking-tight mb-3">GitHub Gist Sync</h3>
             <p className="text-sm text-[#888] leading-relaxed">
               Instantly publish your specialized Agent Skills to GitHub Gists. Share logic, best practices, and recipes directly with the open-source community.
             </p>
          </div>
           <div className="bg-[#0a0a0a] border border-[#222] p-8 flex flex-col items-start hover:border-[#444] transition-colors">
             <Database size={32} style={{ color: primaryColor }} className="mb-6" />
             <h3 className="text-lg font-bold uppercase tracking-tight mb-3">Skill Modules</h3>
             <p className="text-sm text-[#888] leading-relaxed">
               Build reusable component schemas. Tell your agent exactly how to use Stripe, Supabase, or custom auth without writing prompts.
             </p>
          </div>
          <div className="bg-[#0a0a0a] border border-[#222] p-8 flex flex-col items-start hover:border-[#444] transition-colors">
             <Code2 size={32} style={{ color: primaryColor }} className="mb-6" />
             <h3 className="text-lg font-bold uppercase tracking-tight mb-3">Copilot & Cloud</h3>
             <p className="text-sm text-[#888] leading-relaxed">
               Designed for localized IDEs (Cursor, Windsurf) as well as cloud-native agents (Lovable, Genspark, Google Anti-Gravity).
             </p>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full bg-[#111] border border-[#222] p-12 lg:p-20 flex flex-col items-center text-center">
          <Bot size={48} style={{ color: primaryColor }} className="mb-6" />
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6">Stop Repeating Yourself</h2>
          <p className="text-[#888] max-w-xl mx-auto mb-10">
            Automate the context loading phase. {appName} generates the rules that govern your AI's behavior in seconds.
          </p>
          <Link to="/app" className="px-10 py-5 text-sm font-black uppercase tracking-widest text-black transition-transform hover:scale-105" style={{ backgroundColor: primaryColor }}>
             Launch Configurator
          </Link>
        </section>
      </main>

      <footer className="w-full border-t border-[#222] py-8 px-6 text-center text-xs font-mono tracking-widest uppercase text-[#555]">
        &copy; {new Date().getFullYear()} {appName}. Powered by Project Archetypes infrastructure.
      </footer>
    </div>
  );
}
