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

export default function Builder() {
  const { user } = useAuth();
  const { tenant } = useTenant();
  const primaryColor = tenant?.primaryColor || '#0f0';
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('');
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
        description,
        content,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setShowForm(false);
      setName(''); setPlatform(''); setDescription(''); setContent('');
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
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-6 border-b border-[#222]">
        <div>
           <h1 className="text-4xl font-black uppercase tracking-tight text-white m-0">Skill Builder</h1>
           <p className="mt-2 text-xs font-mono uppercase tracking-widest text-[#888]">Construct reusable logic & rules for agents</p>
        </div>
        <div className="flex flex-col md:flex-row items-end md:items-center gap-4">
          <div className="flex items-center gap-2 group relative">
             <Key size={14} className="text-[#888] absolute left-3" />
             <input
               type="password"
               placeholder="GitHub PAT..."
               value={githubToken}
               onChange={handleTokenChange}
               className="bg-[#000] border border-[#333] pl-9 pr-3 py-2 text-xs text-white font-mono outline-none w-32 focus:w-48 transition-all h-[36px]"
               style={{ focusVisible: { borderColor: primaryColor } } as any}
               title="GitHub Personal Access Token for exporting to Gist"
             />
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="border-none text-black px-6 h-[36px] text-[10px] whitespace-nowrap font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
            style={{ backgroundColor: primaryColor }}
          >
            {showForm ? 'Cancel' : <><Plus size={14} /> New Skill</>}
          </button>
        </div>
      </header>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#050505] border border-[#222] p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Skill Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono outline-none transition-colors"
                style={{ borderColor: name ? primaryColor : undefined }}
                placeholder="e.g. Supabase Auth Integration"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Target Platform</label>
              <select
                required
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono outline-none transition-colors appearance-none"
                style={{ borderColor: platform ? primaryColor : undefined }}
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
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Brief Description</label>
              <input
                required
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono outline-none transition-colors"
                style={{ borderColor: description ? primaryColor : undefined }}
                placeholder="What does this skill teach the AI to do?"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Markdown Instructions / Code Payload</label>
              <textarea
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-4 text-sm font-mono outline-none transition-colors h-64 resize-y leading-relaxed"
                style={{ borderColor: content ? primaryColor : undefined, color: primaryColor }}
                placeholder="# Implementation Guidelines..."
              />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="border-none text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-colors" style={{ backgroundColor: primaryColor }}>
              Save Skill
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-20 text-xs font-mono uppercase tracking-widest text-[#555]">Evaluating DB...</div>
      ) : skills.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 text-center border border-dashed border-[#222]">
          <Terminal size={32} className="text-[#333] mb-4" />
          <h3 className="text-lg font-bold text-[#888]">No Skills Loaded</h3>
          <p className="text-xs font-mono uppercase text-[#555] mt-2">Initialize your first AI skill module.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {skills.map((skill) => (
            <div key={skill.id} className="group border border-[#222] bg-[#050505] hover:border-[#444] transition-colors p-6 flex flex-col md:flex-row gap-6">
               <div className="flex-1">
                 <div className="flex justify-between items-start mb-3">
                   <div className="flex items-center gap-2">
                     <Code2 size={16} style={{ color: primaryColor }} />
                     <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#aaa]">{skill.platform}</span>
                   </div>
                 </div>
                 <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                 <p className="text-sm text-[#888] mb-4">{skill.description}</p>
                 
               </div>
               <div className="flex-1 bg-[#111] border border-[#222] rounded p-4 max-h-[200px] overflow-y-auto">
                 <pre className="text-xs font-mono whitespace-pre-wrap" style={{ color: primaryColor }}>{skill.content}</pre>
               </div>
               <div className="hidden md:flex flex-col justify-start gap-1">
                   <button 
                     onClick={() => handlePublishGist(skill)} 
                     disabled={publishingId === skill.id}
                     className="text-[#444] hover:text-white transition-colors p-2 disabled:opacity-50"
                     title="Publish to GitHub Gist"
                   >
                     {publishingId === skill.id ? (
                       <svg className="animate-spin h-4 w-4 text-[#888]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                     ) : <Github size={16} />}
                   </button>
                   <button onClick={() => handleDelete(skill.id)} className="text-[#444] hover:text-red-500 transition-colors p-2" title="Delete Skill">
                     <Trash size={16} />
                   </button>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
