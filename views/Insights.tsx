
import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Task } from '../types';

const Insights = () => {
  const [tasks] = useLocalStorage<Task[]>('ff_tasks', []);

  // Prepare Chart Data
  const categoryCounts = tasks.reduce((acc: any, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    value: categoryCounts[cat]
  }));

  const barData = [
    { name: 'Mon', completed: 4 },
    { name: 'Tue', completed: 7 },
    { name: 'Wed', completed: 5 },
    { name: 'Thu', completed: 8 },
    { name: 'Fri', completed: 6 },
    { name: 'Sat', completed: 2 },
    { name: 'Sun', completed: 1 },
  ];

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316'];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Insights</h1>
        <p className="text-zinc-500 mt-1">Analyze your habits and productivity peaks.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Productivity Bar Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-8">Weekly Completion</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#a1a1aa', fontSize: 12, fontWeight: 500 }} 
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                />
                <Bar 
                  dataKey="completed" 
                  fill="#6366f1" 
                  radius={[8, 8, 8, 8]} 
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Categories Pie Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-8">Focus Distribution</h3>
          <div className="h-[300px] w-full relative">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-zinc-400 font-medium">
                Add tasks to see distribution
              </div>
            )}
            {pieData.length > 0 && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <p className="text-2xl font-black">{tasks.length}</p>
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Tasks</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Detail Stats Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden"
      >
        <div className="p-8 border-b border-zinc-100 dark:border-zinc-800">
          <h3 className="text-xl font-bold">Performance Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-800/50">
                <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Metric</th>
                <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Value</th>
                <th className="px-8 py-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              <tr>
                <td className="px-8 py-6 font-semibold">Avg. Tasks Per Day</td>
                <td className="px-8 py-6">4.2</td>
                <td className="px-8 py-6 text-emerald-600 font-bold">+12%</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-semibold">Deep Work Hours</td>
                <td className="px-8 py-6">18.5h</td>
                <td className="px-8 py-6 text-emerald-600 font-bold">+2.4h</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-semibold">Focus Streak</td>
                <td className="px-8 py-6 font-bold">12 Days</td>
                <td className="px-8 py-6 text-zinc-400 font-bold">Stable</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Insights;
