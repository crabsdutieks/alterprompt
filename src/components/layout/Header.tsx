import { useState } from 'react';
import { Button } from '../ui/Button';

interface HeaderProps {
  activeTab: 'create' | 'improve' | 'library' | 'tutorials';
  onTabChange: (tab: 'create' | 'improve' | 'library' | 'tutorials') => void;
  onNewPrompt: () => void;
}

export function Header({ activeTab, onTabChange, onNewPrompt }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              AlterPrompt
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'create', label: 'Create' },
              { id: 'improve', label: 'Improve' },
              { id: 'library', label: 'Library' },
              { id: 'tutorials', label: 'Learn' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ease-out min-h-[44px] ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-white border border-violet-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <Button onClick={onNewPrompt} size="sm" className="hidden sm:flex">
              New Prompt
            </Button>
            <Button 
              onClick={onNewPrompt} 
              size="sm" 
              className="sm:hidden p-2"
              aria-label="Create new prompt"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-slate-800/50">
        <div className="flex">
          {[
            { id: 'create', label: 'Create' },
            { id: 'improve', label: 'Improve' },
            { id: 'library', label: 'Library' },
            { id: 'tutorials', label: 'Learn' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id as any)}
              className={`flex-1 px-2 py-3 text-xs font-medium transition-all duration-300 ease-out min-h-[44px] ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-white border-t-2 border-violet-400'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
