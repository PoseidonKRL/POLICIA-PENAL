import React, { useState, useEffect } from 'react';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: string) => void;
  currentNote: string;
}

const NoteModal: React.FC<NoteModalProps> = ({ isOpen, onClose, onSave, currentNote }) => {
  const [note, setNote] = useState(currentNote);

  useEffect(() => {
    if (isOpen) {
      setNote(currentNote);
    }
  }, [isOpen, currentNote]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(note);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-zinc-800 border border-zinc-700 rounded-xl shadow-2xl p-6 w-full max-w-md m-4 transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="note-modal-title" className="text-xl font-bold text-amber-300">
          Anotação da Tarefa
        </h2>
        <div className="mt-4">
          <label htmlFor="note-textarea" className="sr-only">Anotação</label>
          <textarea
            id="note-textarea"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full h-40 p-3 bg-zinc-900 border border-zinc-600 rounded-md text-zinc-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
            placeholder="Escreva sua anotação aqui..."
            rows={6}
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
            Salvar Anotação
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteModal;