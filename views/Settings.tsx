
import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Moon, 
  Sun, 
  Bell, 
  Shield, 
  CreditCard,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { UserSettings } from '../types';

const SettingsItem = ({ icon: Icon, label, description, rightElement }: { icon: any, label: string, description: string, rightElement?: React.ReactNode }) => (
  <div className="flex items-center gap-6 p-6 rounded-3xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all group">
    <div className="p-4 bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-2xl group-hover:shadow-sm transition-all">
      <Icon size={24} className="text-zinc-600 dark:text-zinc-300" />
    </div>
    <div className="flex-1">
      <h4 className="font-bold text-lg">{label}</h4>
      <p className="text-zinc-500 text-sm mt-0.5">{description}</p>
    </div>
    {rightElement || <ChevronRight size={20} className="text-zinc-300" />}
  </div>
);

const Settings = () => {
  const [settings, setSettings] = useLocalStorage<UserSettings>('ff_settings', { darkMode: false, userName: 'Alex', focusGoal: 5 });

  const toggleDarkMode = () => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-zinc-500 mt-1">Customize FocusFlow to fit your personal workflow.</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-4">Profile & Display</h3>
        <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm divide-y divide-zinc-50 dark:divide-zinc-800">
          <SettingsItem 
            icon={User} 
            label="Personal Information" 
            description="Manage your display name and email address" 
            rightElement={<div className="text-sm font-bold text-indigo-600">{settings.userName}</div>}
          />
          <SettingsItem 
            icon={settings.darkMode ? Moon : Sun} 
            label="Appearance" 
            description="Toggle between light and dark mode visuals" 
            rightElement={
              <button 
                onClick={toggleDarkMode}
                className={`w-14 h-8 rounded-full p-1 transition-all duration-300 flex items-center ${settings.darkMode ? 'bg-indigo-600' : 'bg-zinc-200'}`}
              >
                <div className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ${settings.darkMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            }
          />
          <SettingsItem 
            icon={Bell} 
            label="Notifications" 
            description="Choose how and when you want to be notified" 
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-4">Workspace</h3>
        <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm divide-y divide-zinc-50 dark:divide-zinc-800">
          <SettingsItem 
            icon={Shield} 
            label="Privacy & Security" 
            description="Manage your passwords and session data" 
          />
          <SettingsItem 
            icon={CreditCard} 
            label="Subscription" 
            description="Manage your billing details and plan" 
            rightElement={<span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-[10px] font-black uppercase rounded-full">Pro Plan</span>}
          />
        </div>
      </div>

      <div className="pt-6">
        <button className="flex items-center gap-3 px-8 py-4 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/10 dark:text-red-400 font-bold rounded-2xl transition-all">
          <LogOut size={20} />
          Sign Out
        </button>
      </div>

      <footer className="text-center pt-10 text-zinc-400 text-xs font-medium">
        <p>FocusFlow v2.5.0 • Made with Passion</p>
        <p className="mt-1 opacity-50">© 2025 Productive Minds Inc.</p>
      </footer>
    </div>
  );
};

export default Settings;
