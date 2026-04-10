import React from 'react';
import { 
  Cpu, 
  Layers, 
  Globe, 
  Link2, 
  BellRing, 
  BarChart3, 
  Zap,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeModule: string;
  setActiveModule: (module: string) => void;
}

const MODULES = [
  { id: 'single-qubit', name: 'Single Qubit Gates', icon: Cpu },
  { id: 'superposition', name: 'Superposition', icon: Layers },
  { id: 'bloch-sphere', name: 'Bloch Sphere', icon: Globe },
  { id: 'entanglement', name: 'Entanglement', icon: Link2 },
  { id: 'bell-states', name: 'Bell States', icon: BellRing },
  { id: 'measurement', name: 'Measurement', icon: BarChart3 },
  { id: 'deutsch-jozsa', name: 'Deutsch-Jozsa', icon: Zap },
];

export const Layout = ({ children, activeModule, setActiveModule }: LayoutProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Mobile menu button */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex-shrink-0 flex flex-col",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            ⚛️
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Quantum Lab</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-4 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Experiments
          </div>
          <nav className="space-y-1 px-2">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => {
                    setActiveModule(mod.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive 
                      ? "bg-indigo-500/10 text-indigo-400" 
                      : "hover:bg-slate-800 hover:text-white"
                  )}
                >
                  <Icon size={18} className={isActive ? "text-indigo-400" : "text-slate-400"} />
                  {mod.name}
                </button>
              );
            })}
          </nav>
        </div>
        
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
          Build with ❤️ by Amritesh
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 pt-16 lg:pt-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
      
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};
