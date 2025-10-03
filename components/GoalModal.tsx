import React, { useState, useEffect } from 'react';

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goal: string) => void;
  currentGoal: string;
}

const GoalModal: React.FC<GoalModalProps> = ({ isOpen, onClose, onSave, currentGoal }) => {
  const [goal, setGoal] = useState(currentGoal);

  useEffect(() => {
    if (isOpen) {
      setGoal(currentGoal);
    }
  }, [isOpen, currentGoal]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(goal);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="goal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-zinc-800 border border-zinc-700 rounded-xl shadow-2xl p-6 w-full max-w-md m-4 transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="goal-modal-title" className="text-xl font-bold text-amber-300">
          Editar Meta do Dia
        </h2>
        <div className="mt-4">
          <label htmlFor="goal-textarea" className="sr-only">Meta do Dia</label>
          <textarea
            id="goal-textarea"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full h-28 p-3 bg-zinc-900 border border-zinc-600 rounded-md text-zinc-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
            placeholder="Qual é o seu foco principal para hoje?"
            rows={4}
          />
        </div>
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-600 text-zinc-100 rounded-md text-sm font-semibold hover:bg-zinc-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-800 focus:ring-zinc-400 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-amber-700 text-amber-100 rounded-md text-sm font-semibold hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-800 focus:ring-amber-500 transition-colors"
          >
            Salvar Meta
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoalModal;