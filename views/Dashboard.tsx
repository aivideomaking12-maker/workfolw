
import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Flame, 
  ChevronRight,
  MoreVertical,
  CheckSquare
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Task, UserSettings } from '../types';

const StatCard = ({ icon: Icon, label, value, color, delay }: { icon: any, label: string, value: string, color: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-sm"
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      <button className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors">
        <MoreVertical size={20} />
      </button>
    </div>
    <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">{label}</p>
    <h3 className="text-3xl font-bold mt-1 tracking-tight">{value}</h3>
  </motion.div>
);

const Dashboard = () => {
  const [tasks] = useLocalStorage<Task[]>('ff_tasks', []);
  const [settings] = useLocalStorage<UserSettings>('ff_settings', { darkMode: false, userName: 'Alex', focusGoal: 5 });

  const completedCount = tasks.filter(t => t.status === 'done').length;
  const activeCount = tasks.filter(t => t.status !== 'done').length;
  const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const recentTasks = [...tasks]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <section>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl font-bold tracking-tight">Good morning, {settings.userName}</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-lg">You've completed {completedCount} tasks this week. Keep the momentum!</p>
        </motion.div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Target} 
          label="Total Tasks" 
          value={tasks.length.toString()} 
          color="bg-blue-600"
          delay={0.1}
        />
        <StatCard 
          icon={Flame} 
          label="Active Focus" 
          value={activeCount.toString()} 
          color="bg-orange-600"
          delay={0.2}
        />
        <StatCard 
          icon={TrendingUp} 
          label="Completion Rate" 
          value={`${completionRate}%`} 
          color="bg-emerald-600"
          delay={0.3}
        />
        <StatCard 
          icon={Clock} 
          label="Goal Progress" 
          value={`${completedCount}/${settings.focusGoal}`} 
          color="bg-indigo-600"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Recent Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Recent Tasks</h2>
            <button className="text-indigo-600 font-semibold text-sm flex items-center hover:underline">
              View All <ChevronRight size={16} />
            </button>
          </div>

          <div className="space-y-4">
            {recentTasks.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-12 text-center">
                <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckSquare size={32} className="text-zinc-400" />
                </div>
                <h3 className="text-lg font-bold">No tasks yet</h3>
                <p className="text-zinc-500 mt-1">Start by adding a new task to your flow.</p>
              </div>
            ) : (
              recentTasks.map((task, idx) => (
                <motion.div 
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 hover:shadow-md transition-all group"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${task.status === 'done' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400'}`}>
                    <CheckSquare size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${task.status === 'done' ? 'text-zinc-400 line-through' : ''}`}>{task.title}</h4>
                    <p className="text-xs text-zinc-500 mt-0.5">{task.category} • {new Date(task.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    task.status === 'done' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50' : 
                    task.status === 'doing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50' : 
                    'bg-zinc-100 text-zinc-700 dark:bg-zinc-800'
                  }`}>
                    {task.status}
                  </span>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar: Insights Preview */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Weekly Insight</h2>
          <div className="bg-zinc-900 dark:bg-indigo-600 p-8 rounded-[2rem] text-white overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-white/70 text-sm font-medium">Top Performer</p>
              <h3 className="text-2xl font-bold mt-1">Productivity is up 12%</h3>
              <p className="text-white/60 mt-4 text-sm leading-relaxed">
                You are most productive on **Tuesdays**. Try scheduling your deep work then.
              </p>
              <button className="mt-6 px-6 py-2 bg-white text-zinc-900 rounded-xl text-sm font-bold hover:bg-zinc-100 transition-colors">
                View Reports
              </button>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12 blur-2xl"></div>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border border-zinc-200 dark:border-zinc-800">
            <h3 className="font-bold mb-4">Focus Goal</h3>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-3 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(completedCount / settings.focusGoal) * 100}%` }}
                className="h-full bg-indigo-600 rounded-full"
              />
            </div>
            <div className="flex justify-between mt-3 text-xs font-medium text-zinc-500">
              <span>{Math.round((completedCount / settings.focusGoal) * 100)}% Complete</span>
              <span>{completedCount} / {settings.focusGoal} tasks</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
