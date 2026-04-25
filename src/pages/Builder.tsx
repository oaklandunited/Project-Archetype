import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTenant } from '../contexts/TenantContext';
import { collection, query, where, getDocs, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Wrench, Plus, Terminal, Trash, Code2, Github, Key } from 'lucide-react';

interface Skill {
  id: string;
  userId: string;
  name: string;
  platform: string;
  description: string;
  content: string;
  createdAt: any;
  updatedAt: any;
}

const INITIAL_TEMPLATES = [
  {
    name: "Supabase Auth Security",
    platform: "Cursor IDE",
    description: "Strict RLS and Auth rules for Supabase implementations.",
    content: "# Supabase Auth Security\n\n1. ALWAYS use safe RLS policies when generating migrations.\n2. Never assume client side data is safe; protect routes via SSR auth checks.\n3. Verify session before any mutation."
  },
  {
    name: "AGENTS.md Best Practices",
    platform: "General / Universal",
    description: "Standard AGENTS.md block for managing context.",
    content: "# AGENTS.md Best Practices\n\n- Write code that is testable.\n- DO NOT output XML unless explicitly requested.\n- Keep function lengths under 50 lines.\n- Read AGENTS.md before proposing new architectural elements."
  },
  {
    name: "React Performance Rules",
    platform: "Windsurf",
    description: "Ensures best practices for React render cycles.",
    content: "# React Performance\n\n- ALWAYS use `useMemo` for expensive calculations.\n- NEVER place inline functions inside loops in render.\n- Keep useEffect dependencies strictly tied to primitives to avoid infinite loops."
  },
  {
    name: "OpenClaw Persona Guide",
    platform: "OpenClaw",
    description: "Persona instructions to define boundaries for OpenClaw.",
    content: "# Persona Boundaries\n\nYou are a stoic, principal-level engineer. You do not explain basic concepts unless asked. You prioritize security and speed. You speak plainly and ignore colloquialisms."
  }
];

export default function Builder() {
  const { user } = useAuth();
  const { tenant } = useTenant();
  const primaryColor = tenant?.primaryColor || 'var(--accent)';
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('');
  const [scope, setScope] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  
  // GitHub Sync State
  const [githubToken, setGithubToken] = useState('');
  const [publishingId, setPublishingId] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('github_pat');
    if (savedToken) setGithubToken(savedToken);
  }, []);

  const handleTokenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setGithubToken(val);
    localStorage.setItem('github_pat', val);
  };

  const fetchSkills = async () => {

    if (!user) return;
    setLoading(true);
    try {
      const q = query(
        collection(db, 'skills'),
        where('userId', '==', user.uid)
      );
      const querySnapshot = await getDocs(q);
      const fetched: Skill[] = [];
      querySnapshot.forEach((doc) => {
        fetched.push({ id: doc.id, ...doc.data() } as Skill);
      });
      fetched.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
      setSkills(fetched);
    } catch (error) {
      console.error("Error fetching skills", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) fetchSkills();
    else { setSkills([]); setLoading(false); }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await addDoc(collection(db, 'skills'), {
        userId: user.uid,
        name,
        platform,
        scope,
        description,
        content,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setShowForm(false);
      setName(''); setPlatform(''); setScope(''); setDescription(''); setContent('');
      fetchSkills();
    } catch (error) {
      console.error("Error adding skill", error);
    }
  };
  
  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'skills', id));
      fetchSkills();
    } catch (error) {
      console.error("Error deleting skill", error);
    }
  };

  const handlePublishGist = async (skill: Skill) => {
    if (!githubToken) {
      alert("Please enter your GitHub Personal Access Token (PAT) at the top right first.");
      return;
    }
    setPublishingId(skill.id);
    try {
      const filename = `${skill.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_skill.md`;
      const res = await fetch('https://api.github.com/gists', {
        method: 'POST',
        headers: {
          'Authorization': `token ${githubToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
        body: JSON.stringify({
          description: `AI Agent Skill: ${skill.name} (${skill.platform})`,
          public: true,
          files: {
            [filename]: {
              content: skill.content || '# Empty Skill Description'
            }
          }
        })
      });
      
      if (!res.ok) {
        throw new Error(`Failed to publish gist: ${res.status} ${res.statusText}`);
      }
      const data = await res.json();
      window.open(data.html_url, '_blank');
    } catch (error) {
      console.error(error);
      alert("Error publishing to GitHub Gist. Make sure your PAT has 'gist' scope permissions.");
    } finally {
      setPublishingId(null);
    }
  };

  if (!user) {
    return (
       <div className="p-10 text-[var(--text-muted)] font-mono text-xs uppercase text-center mt-20 tracking-widest">
        Please login to manage customized agent skills.
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-12 h-full flex flex-col w-full max-w-7xl mx-auto space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-6 border-b border-[var(--panel-border)]">
        <div>
           <h1 className="text-3xl font-black tracking-tight text-[var(--text-main)] m-0">Skill Builder</h1>
           <p className="mt-2 text-sm text-[var(--text-muted)]">Construct reusable logic & rules for agents</p>
        </div>
        <div className="flex flex-col md:flex-row items-end md:items-center gap-4">
          <div className="flex items-center gap-2 group relative">
             <Key size={14} className="text-[var(--text-muted)] absolute left-3" />
             <label htmlFor="github-pat" className="sr-only">GitHub PAT</label>
             <input
               id="github-pat"
               type="password"
               placeholder="GitHub PAT..."
               value={githubToken}
               onChange={handleTokenChange}
               className="bg-[var(--bg-dark)] border border-[var(--panel-border)] pl-9 pr-3 py-2 text-sm text-[var(--text-main)] rounded-md outline-none w-32 focus:w-48 transition-all h-[36px] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
               title="GitHub Personal Access Token for exporting to Gist"
             />
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[var(--accent)] border-none text-white px-6 h-[36px] text-sm whitespace-nowrap font-semibold rounded-md shadow-sm transition-colors flex items-center justify-center gap-2 hover:bg-[var(--accent-hover)] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]"
          >
            {showForm ? 'Cancel' : <><Plus size={16} aria-hidden="true" /> New Skill</>}
          </button>
        </div>
      </header>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[var(--panel-bg)] border border-[var(--panel-border)] rounded-xl shadow-sm p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="skill-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Skill Name</label>
              <input
                id="skill-name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
                placeholder="e.g. Supabase Auth Integration"
              />
            </div>
            <div>
              <label htmlFor="target-platform" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Target Platform</label>
              <select
                id="target-platform"
                required
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] outline-none transition-colors appearance-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
              >
                <option value="" disabled>Select Target Agent...</option>
                <option value="Anthropic (Claude Code)">Anthropic (Claude Code)</option>
                <option value="Google (Anti-Gravity)">Google Anti-Gravity</option>
                <option value="GitHub Copilot">GitHub Copilot</option>
                <option value="Cursor IDE">Cursor IDE</option>
                <option value="Replit Agent">Replit Agent</option>
                <option value="Lovable">Lovable</option>
                <option value="Genspark">Genspark</option>
                <option value="Aider / Cline">Aider / Cline</option>
                <option value="Qodo Gen">Qodo Gen</option>
                <option value="Windsurf">Windsurf</option>
                <option value="OpenClaw">OpenClaw (soul.md)</option>
                <option value="General / Universal">General .prompt.md</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="scope" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Context Scope (Directory Target)</label>
              <input
                id="scope"
                type="text"
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)] font-mono"
                placeholder="e.g. /src/api/** or /frontend/components"
              />
              <p className="mt-1 text-xs text-[var(--text-muted)]">Optional: Restrict these rules to load only when working in specific directories.</p>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Brief Description</label>
              <input
                id="description"
                required
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
                placeholder="What does this skill teach the AI to do?"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="content" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Markdown Instructions / Code Payload</label>
              <textarea
                id="content"
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-4 text-sm font-mono outline-none transition-colors h-64 resize-y leading-relaxed focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)] focus-visible:text-[var(--text-main)]"
                placeholder="# Implementation Guidelines..."
              />
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t border-[var(--panel-border)]">
            <button type="submit" className="bg-[var(--accent)] text-white border-none px-8 py-3 text-sm font-semibold rounded-md shadow-sm transition-colors hover:bg-[var(--accent-hover)] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--panel-bg)]">
              Save Skill
            </button>
          </div>
        </form>
      )}

      {!showForm && (
        <div className="mb-10">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-4">Initialize From Template</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {INITIAL_TEMPLATES.map((tmpl, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setName(tmpl.name);
                  setPlatform(tmpl.platform);
                  setDescription(tmpl.description);
                  setContent(tmpl.content);
                  setShowForm(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-4 rounded-lg text-left hover:border-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer group shadow-sm hover:-translate-y-1 transform duration-200"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)] mb-1">{tmpl.platform}</p>
                <h4 className="text-sm font-bold text-white mb-2 group-hover:text-[var(--accent)] transition-colors">{tmpl.name}</h4>
                <p className="text-xs text-[var(--text-muted)] line-clamp-2">{tmpl.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-20 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">Evaluating DB...</div>
      ) : skills.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 text-center border border-dashed border-[var(--panel-border)] rounded-xl">
          <Terminal size={32} className="text-[var(--panel-border)] mb-4" />
          <h3 className="text-lg font-bold text-[var(--text-main)]">No Skills Loaded</h3>
          <p className="text-sm text-[var(--text-muted)] mt-2">Initialize your first AI skill module.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {skills.map((skill) => (
            <div key={skill.id} className="group border border-[var(--panel-border)] bg-[var(--panel-bg)] rounded-xl shadow-sm hover:border-[var(--text-muted)] transition-colors p-6 flex flex-col md:flex-row gap-6">
               <div className="flex-1">
                 <div className="flex justify-between items-start mb-3">
                   <div className="flex items-center gap-2">
                     <Code2 size={16} className="text-[var(--accent)]" aria-hidden="true" />
                     <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">{skill.platform}</span>
                   </div>
                   {(skill as any).scope && (
                     <span className="text-[10px] font-mono px-2 py-1 bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-full text-[var(--accent)]">
                       scope: {(skill as any).scope}
                     </span>
                   )}
                 </div>
                 <h3 className="text-xl font-bold mb-2 text-[var(--text-main)]">{skill.name}</h3>
                 <p className="text-sm text-[var(--text-muted)] mb-4">{skill.description}</p>
                 
               </div>
               <div className="flex-1 bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md p-4 max-h-[200px] overflow-y-auto">
                 <pre className="text-xs font-mono text-[var(--text-main)] whitespace-pre-wrap">{skill.content}</pre>
               </div>
               <div className="hidden md:flex flex-col justify-start gap-1">
                    <button 
                     onClick={() => handlePublishGist(skill)} 
                     disabled={publishingId === skill.id}
                     className="text-[var(--panel-border)] hover:text-white transition-colors p-2 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                     title="Publish to GitHub Gist"
                     aria-label={`Publish ${skill.name} to GitHub Gist`}
                   >
                     {publishingId === skill.id ? (
                       <svg className="animate-spin h-4 w-4 text-[var(--text-muted)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                     ) : <Github size={16} />}
                   </button>
                   <button onClick={() => handleDelete(skill.id)} className="text-[var(--panel-border)] hover:text-red-500 transition-colors p-2 focus-visible:ring-2 focus-visible:ring-red-500 rounded" title="Delete Skill" aria-label={`Delete skill ${skill.name}`}>
                     <Trash size={16} aria-hidden="true" />
                   </button>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
