
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  BarChart3, 
  Settings as SettingsIcon, 
  Search,
  Bell,
  User,
  Menu,
  X,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalStorage } from './hooks/useLocalStorage';
import Dashboard from './views/Dashboard';
import Tasks from './views/Tasks';
import Insights from './views/Insights';
import Settings from './views/Settings';
import { Task, UserSettings } from './types';

// Fix: explicitly define props for SidebarItem to avoid 'key' prop conflict when spreading
const SidebarItem = ({ icon: Icon, label, path, active }: { icon: any, label: string, path: string, active: boolean }) => (
  <Link to={path} className="block group">
    <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
      active 
      ? 'bg-zinc-900 text-white shadow-lg shadow-zinc-200 dark:shadow-none' 
      : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100'
    }`}>
      <Icon size={20} className={active ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100'} />
      <span className="font-medium">{label}</span>
    </div>
  </Link>
);

// Fix: make children optional in AppLayout props to resolve TS error 'Property children is missing' in some execution contexts
const AppLayout = ({ children }: { children?: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [settings] = useLocalStorage<UserSettings>('ff_settings', { darkMode: false, userName: 'Alex', focusGoal: 5 });
  const location = useLocation();

  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-zinc-950');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-zinc-950');
    }
  }, [settings.darkMode]);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/app' },
    { icon: CheckSquare, label: 'Tasks', path: '/app/tasks' },
    { icon: BarChart3, label: 'Insights', path: '/app/insights' },
    { icon: SettingsIcon, label: 'Settings', path: '/app/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 overflow-x-hidden">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-transform duration-300 transform lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
              F
            </div>
            <span className="text-xl font-bold tracking-tight">FocusFlow</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <SidebarItem 
                key={item.path}
                icon={item.icon}
                label={item.label}
                path={item.path}
                active={location.pathname === item.path || (item.path === '/app' && location.pathname === '/')}
              />
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50">
              <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center">
                <User size={20} className="text-zinc-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{settings.userName}</p>
                <p className="text-xs text-zinc-500 truncate">Pro Member</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-zinc-50/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg"
            >
              <Menu size={24} />
            </button>

            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <Search size={18} className="text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search tasks, insights..." 
                className="bg-transparent border-none focus:ring-0 text-sm w-full outline-none"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-zinc-50 dark:border-zinc-950"></span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-2xl shadow-lg shadow-indigo-100 dark:shadow-none transition-all hover:scale-[1.02] active:scale-[0.98]">
                <Plus size={18} />
                <span className="hidden sm:inline">New Task</span>
              </button>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="p-6 md:p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/app" replace />} />
          <Route path="/app" element={<Dashboard />} />
          <Route path="/app/tasks" element={<Tasks />} />
          <Route path="/app/insights" element={<Insights />} />
          <Route path="/app/settings" element={<Settings />} />
        </Routes>
      </AppLayout>
    </HashRouter>
  );
}
