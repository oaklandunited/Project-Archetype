import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { TerminalSquare, Wrench, Search, Box, Database, Sparkle, ShieldCheck } from 'lucide-react';
import Configurator from './pages/Configurator';
import Dashboard from './pages/Dashboard';
import Builder from './pages/Builder';
import Admin from './pages/Admin';
import Landing from './pages/Landing';
import { Chatbot } from './components/Chatbot';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TenantProvider, useTenant } from './contexts/TenantContext';

function Sidebar() {
  const location = useLocation();
  const { user, isAdmin, signIn, signOut } = useAuth();
  const { tenant } = useTenant();

  const appName = tenant?.appName || 'Project Archetypes';
  const primaryColor = tenant?.primaryColor || 'var(--accent)';

  useEffect(() => {
    // Only override if it's set in the db and not the default fallback used here
    if (tenant?.primaryColor) {
      document.documentElement.style.setProperty('--accent', tenant.primaryColor);
    }
  }, [tenant?.primaryColor]);

  const navItems = [
    { path: '/app', label: 'Configurator', icon: <TerminalSquare size={18} /> },
    { path: '/app/projects', label: 'AI Projects', icon: <Database size={18} /> },
    { path: '/app/builder', label: 'Skill Builder', icon: <Wrench size={18} /> },
  ];

  if (isAdmin) {
    navItems.push({ path: '/app/admin', label: 'Super Admin', icon: <ShieldCheck size={18} /> });
  }

  return (
    <div className="w-[80px] lg:w-[260px] border-r border-[var(--panel-border)] bg-[var(--panel-bg)] flex flex-col justify-between py-6 max-lg:items-center">
      <div className="flex flex-col w-full px-4 items-center lg:items-start">
         <div className="flex items-center gap-3 text-[var(--text-main)] mb-10 px-2 font-sans font-bold text-sm tracking-wide w-full justify-center lg:justify-start">
          {tenant?.logoUrl ? (
            <img src={tenant.logoUrl} alt="Logo" className="w-6 h-6 object-contain" />
          ) : (
            <Sparkle size={20} style={{ color: primaryColor }} />
          )}
          <span className="hidden lg:block">{appName}</span>
        </div>
        
        <nav className="flex flex-col gap-2 w-full">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              aria-label={item.label}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all w-full justify-center lg:justify-start font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--panel-bg)] ${
                (location.pathname === item.path || (item.path === '/app' && location.pathname === '/app/')) 
                  ? 'bg-[var(--bg-dark)] text-white shadow-sm ring-1 ring-[var(--panel-border)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-dark)] hover:text-white border border-transparent'
              }`}
            >
              <span aria-hidden="true" style={{ color: (location.pathname === item.path || (item.path === '/app' && location.pathname === '/app/')) ? primaryColor : undefined }}>{item.icon}</span>
              <span className="hidden lg:block">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="px-4 w-full flex justify-center lg:justify-start mt-4">
        {user ? (
          <button
            onClick={signOut}
            className="flex items-center gap-3 text-sm font-medium text-[var(--text-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md p-2 w-full justify-center lg:justify-start hover:bg-[var(--bg-dark)]"
            aria-label="Sign out"
          >
            <img src={user.photoURL || ''} alt="avatar" className="w-6 h-6 rounded-full" />
            <span className="hidden lg:block">Sign out</span>
          </button>
        ) : (
          <button
            onClick={signIn}
            className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md p-2 hover:bg-[var(--bg-dark)] text-center justify-center lg:justify-start w-full lg:w-auto"
            style={{ color: primaryColor }}
            aria-label="Log in"
          >
            <span className="hidden lg:block">Login</span>
            <span className="lg:hidden">Login</span>
          </button>
        )}
      </div>
    </div>
  );
}

function MainLayout() {
  return (
    <div className="h-screen flex bg-[var(--bg-dark)] text-[var(--text-main)] overflow-hidden relative">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Configurator />} />
          <Route path="projects" element={<Dashboard />} />
          <Route path="builder" element={<Builder />} />
          <Route path="admin" element={<Admin />} />
        </Routes>
      </div>
      <Chatbot />
    </div>
  );
}

function AppContent() {
  const { tenant } = useTenant();
  return (
    <>
      {tenant?.customCss && <style>{tenant.customCss}</style>}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app/*" element={<MainLayout />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TenantProvider>
        <AppContent />
      </TenantProvider>
    </AuthProvider>
  );
}
