import React, { useState } from 'react';
import { Day, Task } from '../types';
import ProgressBar from './ProgressBar';
import TaskItem from './TaskItem';
import ConfirmationModal from './ConfirmationModal';
import GoalModal from './GoalModal';
import NoteModal from './NoteModal';

interface DayCardProps {
  day: Day;
  onToggleTask: (dayId: string, taskId: number) => void;
  onResetDay: (dayId: string) => void;
  onCompleteDay: (dayId: string) => void;
  onUpdateGoal: (dayId: string, newGoal: string) => void;
  onUpdateTaskNote: (dayId: string, taskId: number, newNote: string) => void;
}

const DayCard: React.FC<DayCardProps> = ({ day, onToggleTask, onResetDay, onCompleteDay, onUpdateGoal, onUpdateTaskNote }) => {
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingNoteTask, setEditingNoteTask] = useState<Task | null>(null);
  
  const completedTasks = day.tasks.filter(task => task.completed).length;
  const totalTasks = day.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const handleOpenNoteModal = (task: Task) => {
    setEditingNoteTask(task);
  };

  const handleCloseNoteModal = () => {
    setEditingNoteTask(null);
  };

  const handleSaveNote = (newNote: string) => {
    if (editingNoteTask) {
      onUpdateTaskNote(day.id, editingNoteTask.id, newNote);
      handleCloseNoteModal();
    }
  };

  return (
    <>
      <div id={day.id} className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 rounded-xl shadow-lg p-6 mb-8 transition-all hover:shadow-amber-500/10 hover:border-zinc-600">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-amber-400 tracking-wider">{day.dayName}</h2>
          <p className="text-zinc-400 font-medium">{day.theme}</p>
          {day.subTheme && (
            <p className="mt-2 text-sm text-amber-300 font-semibold bg-amber-900/50 inline-block px-2 py-1 rounded">
              🎯 {day.subTheme}
            </p>
          )}
        </div>

        <div className="mb-6 p-4 bg-zinc-900/40 border border-zinc-700/80 rounded-lg">
          <div className="flex justify-between items-center">
            <h3 className="text-md font-semibold text-zinc-300">🎯 Meta do Dia</h3>
            <button 
              onClick={() => setIsGoalModalOpen(true)}
              className="text-xs text-amber-400 hover:text-amber-300 font-semibold transition-colors py-1 px-2 rounded-md hover:bg-zinc-700"
            >
              Editar
            </button>
          </div>
          <p className="text-zinc-400 text-sm italic mt-2">"{day.goal}"</p>
        </div>
        
        <div className="mb-6">
          <ProgressBar progress={progress} />
          <p className="text-right text-xs text-zinc-400 mt-2">
            {completedTasks}/{totalTasks} Tarefas Concluídas
          </p>
        </div>
        <div className="space-y-2 divide-y divide-zinc-700/50">
          {day.tasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={(taskId) => onToggleTask(day.id, taskId)}
              onOpenNoteModal={() => handleOpenNoteModal(task)}
            />
          ))}
        </div>
        <div className="mt-6 flex justify-end space-x-2">
          <button
            onClick={() => setIsResetModalOpen(true)}
            className="px-4 py-2 bg-red-800 text-red-100 rounded-md text-sm font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-800 focus:ring-red-500 transition-colors">
            Resetar
          </button>
          <button
            onClick={() => onCompleteDay(day.id)}
            className="px-4 py-2 bg-amber-700 text-amber-100 rounded-md text-sm font-semibold hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-800 focus:ring-amber-500 transition-colors">
            Completar Dia
          </button>
        </div>
      </div>

      <ConfirmationModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={() => onResetDay(day.id)}
        title="Confirmar Reset de Tarefas"
      >
        <p>
          Tem certeza que deseja resetar todas as tarefas de <strong className="font-semibold text-amber-300">{day.dayName}</strong>?
          <br/> 
          <span className="text-sm text-zinc-400">Esta ação não pode ser desfeita.</span>
        </p>
      </ConfirmationModal>

      <GoalModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        currentGoal={day.goal}
        onSave={(newGoal) => onUpdateGoal(day.id, newGoal)}
      />

      {editingNoteTask && (
        <NoteModal
          isOpen={!!editingNoteTask}
          onClose={handleCloseNoteModal}
          onSave={handleSaveNote}
          currentNote={editingNoteTask.note || ''}
        />
      )}
    </>
  );
};

export default DayCard;