import React from 'react';

const SuccessAnimation: React.FC = () => {
  return (
    <div 
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 backdrop-blur-sm animate-success-fade-in"
    >
      <div className="text-center text-white p-8 bg-zinc-800/80 border border-amber-500 rounded-2xl shadow-2xl animate-success-scale-up">
        <svg className="w-24 h-24 text-amber-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <h2 className="text-3xl font-bold text-amber-300">Parabéns!</h2>
        <p className="mt-2 text-lg text-zinc-300">Você completou todas as tarefas do dia!</p>
      </div>
    </div>
  );
};

export default SuccessAnimation;