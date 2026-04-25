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
  const primaryColor = tenant?.primaryColor || 'var(--accent)';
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
      <header className="flex justify-between items-end pb-6 border-b border-[var(--panel-border)]">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-[var(--text-main)] m-0">Project Repository</h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">Track your published AI applications</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[var(--accent)] border-none text-white px-6 py-2.5 text-sm font-semibold rounded-md shadow-sm hover:bg-[var(--accent-hover)] transition-colors flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]"
        >
          {showForm ? 'Cancel' : <><Plus size={16} aria-hidden="true" /> Add Project</>}
        </button>
      </header>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[var(--panel-bg)] border border-[var(--panel-border)] rounded-xl shadow-sm p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="project-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Project Name</label>
              <input
                id="project-name"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
                placeholder="My Awesome AI App"
              />
            </div>
            <div>
              <label htmlFor="platform" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Platform Engine</label>
              <input
                id="platform"
                required
                type="text"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
                placeholder="e.g. Gemini, Codex, Vercel"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="url" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Published URL</label>
              <input
                id="url"
                required
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
                placeholder="https://..."
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="credentials" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Credentials / Setup Info (Optional)</label>
              <textarea
                id="credentials"
                value={credentials}
                onChange={(e) => setCredentials(e.target.value)}
                className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] rounded-md px-4 py-3 text-sm text-[var(--text-main)] font-mono outline-none transition-colors h-24 resize-y focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
                placeholder="API Keys, Test Accounts, Admin Info..."
              />
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t border-[var(--panel-border)]">
            <button type="submit" className="bg-[var(--accent)] text-white border-none px-8 py-3 text-sm font-semibold rounded-md shadow-sm transition-colors hover:bg-[var(--accent-hover)] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--panel-bg)]">
              Save Project
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-20 text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">Loading DB...</div>
      ) : projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 text-center border border-dashed border-[var(--panel-border)] rounded-xl">
          <Database size={32} className="text-[var(--panel-border)] mb-4" />
          <h3 className="text-lg font-bold text-[var(--text-main)]">No Records Found</h3>
          <p className="text-sm text-[var(--text-muted)] mt-2">You haven't added any published projects yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div key={proj.id} className="group border border-[var(--panel-border)] bg-[var(--panel-bg)] rounded-xl hover:border-[var(--text-muted)] transition-colors flex flex-col justify-between p-6 shadow-sm">
               <div>
                 <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-2">
                     <AppWindow size={16} className="text-[var(--accent)]" aria-hidden="true" />
                     <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">{proj.platform}</span>
                   </div>
                   <button onClick={() => handleDelete(proj.id)} className="text-[var(--panel-border)] hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-red-500 rounded" aria-label={`Delete ${proj.name}`}>
                     <Trash size={16} aria-hidden="true" />
                   </button>
                 </div>
                 <h3 className="text-xl font-bold mb-2 break-words text-[var(--text-main)]">{proj.name}</h3>
                 <a href={proj.url} target="_blank" rel="noreferrer" className="text-sm text-blue-400 break-all hover:underline focus-visible:ring-2 focus-visible:ring-blue-400 rounded outline-none">
                   {proj.url}
                 </a>
                 {proj.credentials && (
                   <div className="mt-4 pt-4 border-t border-[var(--panel-border)]">
                     <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 block">Credentials</span>
                     <p className="text-sm font-mono text-[var(--text-main)] whitespace-pre-wrap">{proj.credentials}</p>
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
