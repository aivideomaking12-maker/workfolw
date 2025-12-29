
export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: string;
  createdAt: number;
}

export interface UserSettings {
  darkMode: boolean;
  userName: string;
  focusGoal: number;
}

export interface StatsData {
  name: string;
  completed: number;
}
