import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTenant } from '../contexts/TenantContext';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ShieldCheck, Palette, Image as ImageIcon, Sparkles } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export default function Admin() {
  const { isAdmin } = useAuth();
  const { tenant } = useTenant();
  
  const [appName, setAppName] = useState('');
  const [primaryColor, setPrimaryColor] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (tenant) {
      setAppName(tenant.appName || '');
      setPrimaryColor(tenant.primaryColor || '#0f0');
      setLogoUrl(tenant.logoUrl || '');
    } else {
      setAppName('Project Archetypes');
      setPrimaryColor('#0f0');
      setLogoUrl('');
    }
  }, [tenant]);

  if (!isAdmin) {
    return (
      <div className="p-10 text-[var(--text-muted)] font-mono text-xs uppercase text-center mt-20 tracking-widest">
        <ShieldCheck size={48} className="mx-auto mb-4 text-[#333]" />
        Access Denied. Super Admin only.
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    
    try {
      const docId = tenant?.id || uuidv4().replace(/-/g, '').substring(0, 20);
      const tenantRef = doc(db, 'tenants', docId);
      await setDoc(tenantRef, {
        appName,
        primaryColor,
        logoUrl,
        updatedAt: serverTimestamp()
      }, { merge: true });
      setMessage('Tenant configuration saved successfully.');
    } catch (error) {
      console.error("Error saving tenant", error);
      setMessage('Error saving configuration.');
    }
    
    setSaving(false);
  };

  return (
    <div className="p-6 lg:p-12 h-full flex flex-col w-full max-w-4xl mx-auto space-y-10">
      <header className="flex justify-between items-end pb-6 border-b border-[#222]">
        <div>
           <h1 className="text-4xl font-black uppercase tracking-tight text-white m-0">Super Admin</h1>
           <p className="mt-2 text-xs font-mono uppercase tracking-widest text-[#888]">Manage Global Tenant & White-labeling</p>
        </div>
      </header>

      <form onSubmit={handleSave} className="bg-[#050505] border border-[#222] p-8 space-y-8">
        {message && (
          <div className="bg-[#111] border border-[#333] p-4 text-xs font-mono text-[#0f0]">
            {message}
          </div>
        )}

        <div className="space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#aaa] border-b border-[#222] pb-2 flex items-center gap-2">
            <Sparkles size={14} /> Application Branding
          </h2>
          <div>
            <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2">Platform Name</label>
            <input
              required
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
              placeholder="e.g. Agent Toolbox"
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2 flex items-center gap-2">
              <Palette size={12} /> Primary Accent Color (Hex)
            </label>
            <div className="flex gap-4 items-center">
              <input
                required
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-12 h-12 bg-transparent border-none cursor-pointer"
              />
              <input
                required
                type="text"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="flex-1 bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
                placeholder="#00ff00"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-[10px] font-mono tracking-widest uppercase text-[#888] mb-2 flex items-center gap-2">
               <ImageIcon size={12} /> Custom Logo URL
            </label>
            <input
              type="url"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              className="w-full bg-[#000] border border-[#333] px-4 py-3 text-sm text-white font-mono focus:border-[#0f0] outline-none transition-colors"
              placeholder="https://..."
            />
            {logoUrl && (
               <div className="mt-4 p-4 border border-[#222] bg-[#000] inline-block">
                  <img src={logoUrl} alt="Logo Preview" className="max-h-12" />
               </div>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-[#222]">
          <button 
            type="submit" 
            disabled={saving}
            className="bg-white border-none text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </form>
    </div>
  );
}
