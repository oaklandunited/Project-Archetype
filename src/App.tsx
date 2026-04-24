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
  const primaryColor = tenant?.primaryColor || '#0f0';

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', primaryColor);
  }, [primaryColor]);

  const navItems = [
    { path: '/app', label: 'Configurator', icon: <TerminalSquare size={16} /> },
    { path: '/app/projects', label: 'AI Projects', icon: <Database size={16} /> },
    { path: '/app/builder', label: 'Skill Builder', icon: <Wrench size={16} /> },
  ];

  if (isAdmin) {
    navItems.push({ path: '/app/admin', label: 'Super Admin', icon: <ShieldCheck size={16} /> });
  }

  return (
    <div className="w-[80px] lg:w-[240px] border-r border-[#222] bg-[#050505] flex flex-col justify-between py-6 max-lg:items-center">
      <div className="flex flex-col w-full px-4 items-center lg:items-start">
        <div className="flex items-center gap-3 text-white mb-10 px-2 font-mono uppercase tracking-widest text-xs font-bold w-full justify-center lg:justify-start">
          {tenant?.logoUrl ? (
            <img src={tenant.logoUrl} alt="Logo" className="w-5 h-5 object-contain" />
          ) : (
            <Sparkle size={18} style={{ color: primaryColor }} />
          )}
          <span className="hidden lg:block text-[#eee]">{appName}</span>
        </div>
        
        <nav className="flex flex-col gap-2 w-full">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded transition-all w-full justify-center lg:justify-start font-mono text-xs uppercase tracking-wider ${
                (location.pathname === item.path || (item.path === '/app' && location.pathname === '/app/')) 
                  ? 'bg-[#1a1a1a] text-white border border-[#333]'
                  : 'text-[#888] hover:bg-[#111] hover:text-[#ccc] border border-transparent'
              }`}
            >
              <span style={{ color: (location.pathname === item.path || (item.path === '/app' && location.pathname === '/app/')) ? primaryColor : undefined }}>{item.icon}</span>
              <span className="hidden lg:block">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="px-4 w-full flex justify-center lg:justify-start mt-4">
        {user ? (
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-xs font-mono uppercase text-[#888] hover:text-white transition-colors"
          >
            <img src={user.photoURL || ''} alt="avatar" className="w-6 h-6 rounded-full" />
            <span className="hidden lg:block">Sign out</span>
          </button>
        ) : (
          <button
            onClick={signIn}
            className="flex items-center gap-2 text-xs font-mono uppercase transition-colors hover:text-white"
            style={{ color: primaryColor }}
          >
            <span className="hidden lg:block">Login</span>
          </button>
        )}
      </div>
    </div>
  );
}

function MainLayout() {
  return (
    <div className="h-screen flex bg-[#0d0d0d] text-white overflow-hidden relative">
      <Sidebar />
      <div className="flex-1 overflow-auto bg-[#000]">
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

export default function App() {
  return (
    <AuthProvider>
      <TenantProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/app/*" element={<MainLayout />} />
          </Routes>
        </BrowserRouter>
      </TenantProvider>
    </AuthProvider>
  );
}
