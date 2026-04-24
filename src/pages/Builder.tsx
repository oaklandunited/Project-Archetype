import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { collection, query, where, getDocs, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Wrench, Plus, Terminal, Trash, Code2 } from 'lucide-react';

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
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');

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

  if (!user) {
    return (
       <div className="p-10 text-[var(--text-muted)] font-mono text-xs uppercase text-center mt-20 tracking-widest">
        Please login to manage customized agent skills.
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-12 h-full flex flex-col w-full max-w-7xl mx-auto space-y-10">
      <header className="flex justify-between items-end pb-6 border-b border-[#222]">
        <div>
           <h1 className="text-4xl font-black uppercase tracking-tight text-white m-0">Skill Builder</h1>
           <p className="mt-2 text-xs font-mono uppercase tracking-widest text-[#888]">Construct reusable logic & rules for agents</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#0f0] border-none text-black px-6 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-[#0c0] transition-colors flex items-center gap-2"
        >
          {showForm ? 'Cancel' : <><Plus size={14} /> New Skill</>}
        </button>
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
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
                placeholder="e.g. Supabase Auth Integration"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Target Platform</label>
              <select
                required
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors appearance-none"
              >
                <option value="" disabled>Select Target Agent...</option>
                <option value="Anthropic (Claude Code)">Anthropic (Claude Code)</option>
                <option value="Google (Anti-Gravity)">Google Anti-Gravity</option>
                <option value="GitHub Copilot">GitHub Copilot</option>
                <option value="Cursor IDE">Cursor IDE</option>
                <option value="OpenClaw">OpenClaw (soul.md)</option>
                <option value="Replit Agent">Replit Agent</option>
                <option value="Lovable / Genspark">Lovable / Genspark</option>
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
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
                placeholder="What does this skill teach the AI to do?"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Markdown Instructions / Code Payload</label>
              <textarea
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-4 text-sm text-green-400 font-mono focus:border-[#0f0] outline-none transition-colors h-64 resize-y leading-relaxed"
                placeholder="# Implementation Guidelines..."
              />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="bg-white border-none text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-colors">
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
                     <Code2 size={16} className="text-[#0f0]" />
                     <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#aaa]">{skill.platform}</span>
                   </div>
                 </div>
                 <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                 <p className="text-sm text-[#888] mb-4">{skill.description}</p>
                 
               </div>
               <div className="flex-1 bg-[#111] border border-[#222] rounded p-4 max-h-[200px] overflow-y-auto">
                 <pre className="text-xs font-mono text-[#0f0] whitespace-pre-wrap">{skill.content}</pre>
               </div>
               <div className="hidden md:flex flex-col justify-start">
                   <button onClick={() => handleDelete(skill.id)} className="text-[#444] hover:text-red-500 transition-colors p-2">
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
