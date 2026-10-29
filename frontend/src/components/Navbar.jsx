import React from 'react';
import { LogOut, User as UserIcon, Shield, Video, Layers } from 'lucide-react';

export default function Navbar({ user, onLogout, onOpenAuth, currentView, onViewChange, backendOnline }) {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 px-6 py-3.5 flex items-center justify-between">
      <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onViewChange('home')}>
        <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-lg text-white shadow-md shadow-indigo-500/20">
          SB
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white flex items-center space-x-2">
            <span>SignBridge</span>
            <span className="text-[10px] uppercase font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full">
              Phase 4 Core
            </span>
          </h1>
          <p className="text-xs text-slate-400">AI-Powered Accessible Interview Platform</p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Backend status indicator */}
        <span className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
          backendOnline
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
        }`}>
          <span className={`h-1.5 w-1.5 rounded-full mr-1.5 ${backendOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
          {backendOnline ? 'Backend Online' : 'Backend Offline'}
        </span>

        {user ? (
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-slate-800/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                user.role === 'candidate' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                user.role === 'interviewer' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                'bg-blue-500/20 text-blue-300 border border-blue-500/30'
              }`}>
                {user.role}
              </span>
              <span className="font-medium text-slate-200">{user.name}</span>
            </div>

            {currentView !== 'dashboard' && (
              <button
                onClick={() => onViewChange('dashboard')}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
              >
                Dashboard
              </button>
            )}

            <button
              onClick={onLogout}
              title="Logout"
              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors border border-transparent hover:border-red-500/20"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg shadow-sm shadow-indigo-600/30 transition-colors"
          >
            Sign In / Register
          </button>
        )}
      </div>
    </header>
  );
}
