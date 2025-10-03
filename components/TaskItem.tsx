import React from 'react';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (taskId: number) => void;
  onOpenNoteModal: () => void;
}

const getCategoryColor = (category: string) => {
  if (category.startsWith('TAF')) return 'bg-red-600 text-white';
  if (category.startsWith('Teoria')) return 'bg-blue-800 text-white';
  if (category.startsWith('Relatório')) return 'bg-amber-600 text-white';
  if (category.startsWith('Organização')) return 'bg-gray-600 text-white';
  return 'bg-zinc-600 text-zinc-200';
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onOpenNoteModal }) => {
  return (
    <div className="flex items-start py-3 px-2 rounded-lg hover:bg-zinc-700/50 transition-colors group">
      <div className="flex items-center h-6">
        <input
          id={`task-${task.id}`}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="h-5 w-5 rounded border-zinc-500 text-amber-500 focus:ring-amber-600 bg-zinc-800 cursor-pointer"
        />
      </div>
      <div className="ml-4 text-sm flex-1">
        <label htmlFor={`task-${task.id}`} className="font-medium text-zinc-300 cursor-pointer">
          <span
            className={`mr-2 px-2 py-0.5 rounded-md text-xs font-semibold ${getCategoryColor(task.category)}`}
          >
            {task.category}
          </span>
          <span className={`transition-all ${task.completed ? 'line-through text-zinc-500 opacity-70' : 'text-zinc-100'}`}>
            {task.description}
          </span>
        </label>
      </div>
      <button
        onClick={onOpenNoteModal}
        title="Adicionar/Ver Anotação"
        aria-label="Adicionar ou ver anotação da tarefa"
        className="ml-2 p-1 rounded-md opacity-50 group-hover:opacity-100 focus:opacity-100 transition-opacity flex-shrink-0"
      >
        {task.note ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-amber-400">
            <path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" />
            <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-zinc-500 group-hover:text-zinc-300 transition-colors">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default TaskItem;