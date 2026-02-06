
import React from 'react';
import { AdminStats } from '../types';

interface AdminPanelProps {
  stats: AdminStats;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ stats, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="bg-zinc-900 text-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 className="text-xs uppercase tracking-[0.4em] text-zinc-500 mb-8 font-bold">Painel de Controle</h3>
        
        <div className="space-y-6">
          <div className="bg-zinc-800/50 p-6 rounded-3xl border border-zinc-800">
            <p className="text-zinc-400 text-sm mb-1 uppercase tracking-widest">Conversões Totais</p>
            <p className="text-5xl font-bold tracking-tighter">{stats.totalClicks}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800 text-center">
              <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-1">Status API</p>
              <div className="flex items-center justify-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-semibold">Online</span>
              </div>
            </div>
            <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800 text-center">
              <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-1">Plataforma</p>
              <span className="text-xs font-semibold">React v18</span>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-[10px] text-zinc-600 uppercase tracking-widest">
          © {new Date().getFullYear()} Gestão Digital Dental
        </p>
      </div>
    </div>
  );
};

export default AdminPanel;
