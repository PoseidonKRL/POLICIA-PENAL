// FIX: Define and export the Task interface, which was previously imported from a missing file.
export interface Task {
  id: number;
  category: string;
  description: string;
  completed: boolean;
  note?: string;
}

export interface Day {
  id: string;
  dayName: string;
  theme: string;
  subTheme?: string;
  tasks: Task[];
  goal: string;
}