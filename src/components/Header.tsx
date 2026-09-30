import React from 'react';
import { Persona } from '../types';
import { PERSONAS } from '../data/personas';
import {
  Sparkles,
  Instagram,
  Layers,
  Calendar,
  Flame,
  Shuffle,
  BookOpen,
  Music,
  ShieldCheck,
  Wand2,
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activePersona: Persona;
  setActivePersona: (persona: Persona) => void;
  hasApiKey: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  activePersona,
  setActivePersona,
  hasApiKey,
}) => {
  const tabs = [
    { id: 'generator', label: 'Prompt Studio', icon: Sparkles },
    { id: 'refiner', label: 'Gemini Refiner L2', icon: Wand2 },
    { id: 'preview', label: 'Instagram Preview', icon: Instagram },
    { id: 'motion', label: 'Photoshop & AE', icon: Layers },
    { id: 'audio', label: 'Audio Vault', icon: Music },
    { id: 'algorithm', label: 'Explore Algorithm', icon: Flame },
    { id: 'routine', label: 'Daily Schedule', icon: Calendar },
    { id: 'battle', label: '6-Persona A/B Lab', icon: Shuffle },
    { id: 'meta_prompts', label: 'Master Prompts', icon: BookOpen },
  ];

  return (
    <header className="border-b border-neutral-800/80 bg-[#0a0a0d]/95 backdrop-blur-md sticky top-0 z-50">
      {/* Top Banner: Brand & Persona Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500/20 via-neutral-900 to-sky-500/20 border border-neutral-700/80 flex items-center justify-center text-rose-400 font-bold tracking-wider text-sm">
            AG
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-semibold text-neutral-100 tracking-tight">AlgoGhost</h1>
              <span className="text-neutral-600">/</span>
              <span className="text-xs text-neutral-400 font-mono">Instagram AI Growth Engine</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-neutral-400 mt-0.5">
              <span>Gemini 3 Pro + Flash</span>
              <span aria-hidden="true">·</span>
              <span>Persian Visuals + Viral Captions</span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                <span>Explore Ready</span>
              </span>
            </div>
          </div>
        </div>

        {/* Persona Selector with Vibe Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-xs text-neutral-400 whitespace-nowrap pl-1 font-mono">Channel:</span>
          <div className="flex items-center gap-1.5 p-1 bg-neutral-900/90 border border-neutral-800 rounded-lg">
            {PERSONAS.map((p) => {
              const isActive = activePersona.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePersona(p)}
                  className={`px-2.5 py-1 text-xs rounded transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-neutral-800 text-neutral-100 font-medium shadow-sm border border-neutral-700'
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/40'
                  }`}
                  title={`${p.name} — ${p.persianTitle}`}
                >
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: p.accentColor }}
                  />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Signature Lock Status Bar */}
      <div className="bg-neutral-900/40 border-t border-neutral-800/60 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
          <div className="flex items-center gap-2 text-neutral-300">
            <span className="text-neutral-400 font-mono text-[11px]">VOICE_SIGNATURE:</span>
            <span className="text-neutral-100 font-medium">{activePersona.signatureTone}</span>
            <span className="text-neutral-600">/</span>
            <span className="text-neutral-400 italic truncate max-w-md font-persian" dir="rtl">
              "{activePersona.defaultSignoff}"
            </span>
          </div>
          <div className="flex items-center gap-3 text-neutral-400">
            <span>Aspect Ratios: <strong className="text-neutral-200">4:5 Feed</strong> / <strong className="text-neutral-200">9:16 Reels</strong></span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="flex items-center gap-1 text-sky-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero-Strike Audio</span>
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none py-2 border-t border-neutral-900">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-neutral-800/90 text-neutral-100 border border-neutral-700/80 shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-rose-400' : 'text-neutral-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
