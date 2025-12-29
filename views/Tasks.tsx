
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  Clock,
  Filter,
  MoreVertical,
  X
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Task, TaskStatus } from '../types';

const Tasks = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('ff_tasks', []);
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Task State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Work');
  const [newDescription, setNewDescription] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const task: Task = {
      id: crypto.randomUUID(),
      title: newTitle,
      description: newDescription,
      status: 'todo',
      category: newCategory,
      createdAt: Date.now()
    };

    setTasks([task, ...tasks]);
    setNewTitle('');
    setNewDescription('');
    setIsModalOpen(false);
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextStatus: Record<TaskStatus, TaskStatus> = {
          'todo': 'doing',
          'doing': 'done',
          'done': 'todo'
        };
        return { ...t, status: nextStatus[t.status] };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => filter === 'all' || t.status === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="text-zinc-500 mt-1">Manage your daily workflow and priorities.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            {(['all', 'todo', 'doing', 'done'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  filter === f 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm' 
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="p-2 bg-indigo-600 text-white rounded-xl shadow-lg hover:scale-105 transition-all"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => (
            <motion.div
              layout
              key={task.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  task.category === 'Work' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40' : 
                  task.category === 'Personal' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40' : 
                  'bg-zinc-100 text-zinc-700 dark:bg-zinc-800'
                }`}>
                  {task.category}
                </span>
                <button onClick={() => deleteTask(task.id)} className="text-zinc-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                  <Trash2 size={18} />
                </button>
              </div>

              <h3 className={`text-lg font-bold leading-snug mb-2 ${task.status === 'done' ? 'text-zinc-400 line-through' : ''}`}>
                {task.title}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm line-clamp-3 mb-6 flex-1 italic">
                {task.description || "No description provided."}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800 mt-auto">
                <button 
                  onClick={() => toggleTaskStatus(task.id)}
                  className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                    task.status === 'done' ? 'text-emerald-600' : 
                    task.status === 'doing' ? 'text-blue-600' : 
                    'text-zinc-400 hover:text-zinc-600'
                  }`}
                >
                  {task.status === 'done' ? <CheckCircle2 size={18} /> : task.status === 'doing' ? <Clock size={18} /> : <Circle size={18} />}
                  <span className="capitalize">{task.status}</span>
                </button>
                <div className="text-[10px] text-zinc-400 font-medium">
                  {new Date(task.createdAt).toLocaleDateString()}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-zinc-200 dark:border-zinc-800">
              <Filter size={32} className="text-zinc-300" />
            </div>
            <h3 className="text-xl font-bold">No tasks found</h3>
            <p className="text-zinc-500 mt-2">Try changing your filter or add a new task.</p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold">Create Task</h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={addTask} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Task Title</label>
                    <input 
                      autoFocus
                      required
                      value={newTitle}
                      onChange={e => setNewTitle(e.target.value)}
                      type="text" 
                      placeholder="What needs to be done?"
                      className="w-full px-5 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-medium transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Category</label>
                      <select 
                        value={newCategory}
                        onChange={e => setNewCategory(e.target.value)}
                        className="w-full px-5 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-medium transition-all appearance-none"
                      >
                        <option>Work</option>
                        <option>Personal</option>
                        <option>Study</option>
                        <option>Health</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Priority</label>
                      <div className="flex bg-zinc-50 dark:bg-zinc-800 p-1 rounded-2xl">
                        <button type="button" className="flex-1 py-3 text-xs font-bold bg-white dark:bg-zinc-700 rounded-xl shadow-sm">Low</button>
                        <button type="button" className="flex-1 py-3 text-xs font-bold text-zinc-400">High</button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Description (Optional)</label>
                    <textarea 
                      value={newDescription}
                      onChange={e => setNewDescription(e.target.value)}
                      rows={3}
                      placeholder="Add more details about this task..."
                      className="w-full px-5 py-4 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-medium transition-all resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-xl shadow-indigo-100 dark:shadow-none transition-all active:scale-[0.98]"
                  >
                    Add Task
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tasks;
