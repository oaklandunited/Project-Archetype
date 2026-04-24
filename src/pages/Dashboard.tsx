import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTenant } from '../contexts/TenantContext';
import { collection, query, where, getDocs, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Database, Plus, AppWindow, Trash } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface Project {
  id: string;
  userId: string;
  name: string;
  url: string;
  platform: string;
  credentials?: string;
  createdAt: any;
  updatedAt: any;
}

export default function Dashboard() {
  const { user } = useAuth();
  const { tenant } = useTenant();
  const primaryColor = tenant?.primaryColor || '#0f0';
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [platform, setPlatform] = useState('');
  const [credentials, setCredentials] = useState('');

  const fetchProjects = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const q = query(
        collection(db, 'projects'),
        where('userId', '==', user.uid)
      );
      const querySnapshot = await getDocs(q);
      const projs: Project[] = [];
      querySnapshot.forEach((doc) => {
        projs.push({ id: doc.id, ...doc.data() } as Project);
      });
      // Sort in memory as composite index is needed for orderBy with where
      projs.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
      setProjects(projs);
    } catch (error) {
      console.error("Error fetching projects", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) {
      fetchProjects();
    } else {
      setProjects([]);
      setLoading(false);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      const docId = uuidv4().replace(/-/g, '').substring(0, 20); // create a valid random ID
      await addDoc(collection(db, 'projects'), {
        userId: user.uid,
        name,
        url,
        platform,
        credentials,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setShowForm(false);
      setName(''); setUrl(''); setPlatform(''); setCredentials('');
      fetchProjects();
    } catch (error) {
      console.error("Error adding project", error);
    }
  };
  
  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'projects', id));
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project", error);
    }
  };

  if (!user) {
    return (
      <div className="p-10 text-[var(--text-muted)] font-mono text-xs uppercase text-center mt-20 tracking-widest">
        Please login to view your published AI projects.
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-12 h-full flex flex-col w-full max-w-7xl mx-auto space-y-10">
      <header className="flex justify-between items-end pb-6 border-b border-[#222]">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tight text-white m-0">Project Repository</h1>
          <p className="mt-2 text-xs font-mono uppercase tracking-widest text-[#888]">Track your published AI applications</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-white border-none text-black px-6 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center gap-2"
        >
          {showForm ? 'Cancel' : <><Plus size={14} /> Add Project</>}
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#0a0a0a] border border-[#222] p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Project Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
                placeholder="My Awesome AI App"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Platform Engine</label>
              <input
                required
                type="text"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
                placeholder="e.g. Gemini, Codex, Vercel"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Published URL</label>
              <input
                required
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
                placeholder="https://..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Credentials / Setup Info (Optional)</label>
              <textarea
                value={credentials}
                onChange={(e) => setCredentials(e.target.value)}
                className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono outline-none transition-colors h-24 resize-y"
                style={{ borderColor: credentials ? primaryColor : undefined }}
                placeholder="API Keys, Test Accounts, Admin Info..."
              />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="border-none text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-colors font-mono" style={{ backgroundColor: primaryColor }}>
              Save Project
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-20 text-xs font-mono uppercase tracking-widest text-[#555]">Loading DB...</div>
      ) : projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 text-center border border-dashed border-[#222]">
          <Database size={32} className="text-[#333] mb-4" />
          <h3 className="text-lg font-bold text-[#888]">No Records Found</h3>
          <p className="text-xs font-mono uppercase text-[#555] mt-2">You haven't added any published projects yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div key={proj.id} className="group border border-[#222] bg-[#050505] hover:border-[#444] transition-colors flex flex-col justify-between p-6">
               <div>
                 <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-2">
                     <AppWindow size={16} style={{ color: primaryColor }} />
                     <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#aaa]">{proj.platform}</span>
                   </div>
                   <button onClick={() => handleDelete(proj.id)} className="text-[#444] hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                     <Trash size={14} />
                   </button>
                 </div>
                 <h3 className="text-xl font-bold mb-2 break-words">{proj.name}</h3>
                 <a href={proj.url} target="_blank" rel="noreferrer" className="text-xs text-blue-400 font-mono break-all hover:underline">
                   {proj.url}
                 </a>
                 {proj.credentials && (
                   <div className="mt-4 pt-4 border-t border-[#1a1a1a]">
                     <span className="text-[10px] uppercase font-mono tracking-widest text-[#555] mb-2 block">Credentials</span>
                     <p className="text-sm font-mono text-[#888] whitespace-pre-wrap">{proj.credentials}</p>
                   </div>
                 )}
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
