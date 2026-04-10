import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { RotateCcw } from 'lucide-react';

interface ExperimentContainerProps {
  title: string;
  description: string;
  onReset?: () => void;
  children: React.ReactNode;
  theoryContent?: React.ReactNode;
}

export const ExperimentContainer = ({ 
  title, 
  description, 
  onReset,
  children,
  theoryContent
}: ExperimentContainerProps) => {
  const [activeTab, setActiveTab] = useState<'experiment' | 'theory'>('experiment');

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{title}</h2>
          <p className="text-slate-500 mt-1">{description}</p>
        </div>
        
        <div className="flex items-center gap-3">
          {onReset && (
            <button 
              onClick={onReset}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm text-sm font-medium"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-100 px-2 pt-2 bg-slate-50/50">
          <button
            onClick={() => setActiveTab('experiment')}
            className={cn(
              "px-6 py-3 text-sm font-medium border-b-2 transition-colors",
              activeTab === 'experiment' 
                ? "border-indigo-500 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
            )}
          >
            Experiment & Visualization
          </button>
          {theoryContent && (
            <button
              onClick={() => setActiveTab('theory')}
              className={cn(
                "px-6 py-3 text-sm font-medium border-b-2 transition-colors",
                activeTab === 'theory' 
                  ? "border-indigo-500 text-indigo-600" 
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              )}
            >
              Theory
            </button>
          )}
        </div>
        
        <div className="p-6">
          {activeTab === 'experiment' ? children : theoryContent}
        </div>
      </div>
    </div>
  );
};
