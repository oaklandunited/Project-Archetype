import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTenant } from '../contexts/TenantContext';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ShieldCheck, Palette, Image as ImageIcon, Sparkles, FileCode } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export default function Admin() {
  const { isAdmin } = useAuth();
  const { tenant } = useTenant();
  
  const [appName, setAppName] = useState('');
  const [primaryColor, setPrimaryColor] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [customCss, setCustomCss] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (tenant) {
      setAppName(tenant.appName || '');
      setPrimaryColor(tenant.primaryColor || '#6366f1');
      setLogoUrl(tenant.logoUrl || '');
      setCustomCss(tenant.customCss || '');
    } else {
      setAppName('Project Archetypes');
      setPrimaryColor('#6366f1');
      setLogoUrl('');
      setCustomCss('');
    }
  }, [tenant]);

  if (!isAdmin) {
    return (
      <div className="p-10 text-[var(--text-muted)] font-mono text-xs uppercase text-center mt-20 tracking-widest">
        <ShieldCheck size={48} className="mx-auto mb-4 text-[var(--panel-border)]" />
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
        customCss,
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
      <header className="flex justify-between items-end pb-6 border-b border-[var(--panel-border)]">
        <div>
           <h1 className="text-3xl font-black tracking-tight text-[var(--text-main)] m-0">Super Admin</h1>
           <p className="mt-2 text-sm text-[var(--text-muted)]">Manage Global Tenant & White-labeling</p>
        </div>
      </header>

      <form onSubmit={handleSave} className="bg-[var(--panel-bg)] border border-[var(--panel-border)] p-8 space-y-8 rounded-xl shadow-sm">
        {message && (
          <div className="bg-[var(--bg-dark)] border border-[var(--accent)] p-4 text-sm text-[var(--accent)] rounded-md">
            {message}
          </div>
        )}

        <div className="space-y-6">
          <h2 className="text-base font-semibold text-[var(--text-main)] border-b border-[var(--panel-border)] pb-2 flex items-center gap-2">
            <Sparkles size={18} /> Application Branding
          </h2>
          <div>
            <label htmlFor="app-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">Platform Name</label>
            <input
              id="app-name"
              required
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] px-4 py-3 text-sm text-[var(--text-main)] rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
              placeholder="e.g. Agent Toolbox"
            />
          </div>
          
          <div>
            <label htmlFor="primary-color" className="inline-flex text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 items-center gap-2">
              <Palette size={14} aria-hidden="true" /> Primary Accent Color (Hex)
            </label>
            <div className="flex gap-4 items-center">
              <input
                required
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-12 h-12 bg-transparent border-none cursor-pointer focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md"
                aria-label="Pick color"
              />
              <input
                id="primary-color"
                required
                type="text"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="flex-1 bg-[var(--bg-dark)] border border-[var(--panel-border)] px-4 py-3 text-sm text-[var(--text-main)] font-mono rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
                placeholder="#6366f1"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="logo-url" className="inline-flex text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2 items-center gap-2">
               <ImageIcon size={14} aria-hidden="true" /> Custom Logo URL
            </label>
            <input
              id="logo-url"
              type="url"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] px-4 py-3 text-sm text-[var(--text-main)] rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)]"
              placeholder="https://..."
            />
            {logoUrl && (
               <div className="mt-4 p-4 border border-[var(--panel-border)] bg-[var(--bg-dark)] inline-block rounded-md">
                  <img src={logoUrl} alt="Logo Preview" className="max-h-12" />
               </div>
            )}
          </div>
          
          <h2 className="text-base font-semibold text-[var(--text-main)] border-b border-[var(--panel-border)] pb-2 pt-6 flex items-center gap-2">
            <FileCode size={18} /> Global CSS Overrides
          </h2>
          <div>
            <label htmlFor="custom-css" className="inline-flex text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Inject Custom Styles
            </label>
            <textarea
              id="custom-css"
              value={customCss}
              onChange={(e) => setCustomCss(e.target.value)}
              rows={8}
              className="w-full bg-[var(--bg-dark)] border border-[var(--panel-border)] px-4 py-3 text-sm text-[var(--text-main)] font-mono rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:border-[var(--accent)] resize-y whitespace-pre"
              placeholder="body {&#10;  background-color: #ffffff;&#10;}&#10;&#10;h1 {&#10;  font-family: 'Comic Sans MS';&#10;}"
            />
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Write standard CSS here. It will be injected globally and overrides the default tailwind configuration. Use <code>var(--accent)</code> etc. if you prefer.
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-[var(--panel-border)]">
          <button 
            type="submit" 
            disabled={saving}
            className="bg-[var(--accent)] text-white border-none px-8 py-3 text-sm font-semibold rounded-md hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--panel-bg)] shadow-sm"
          >
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </form>
    </div>
  );
}
