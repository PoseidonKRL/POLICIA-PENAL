import React from 'react';

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const progressPercentage = Math.round(progress);
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-amber-300">Progresso</span>
        <span className="text-sm font-medium text-amber-300">{progressPercentage}%</span>
      </div>
      <div className="w-full bg-zinc-700 rounded-full h-2.5">
        <div 
          className="bg-amber-500 h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${progressPercentage}%` }}>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;