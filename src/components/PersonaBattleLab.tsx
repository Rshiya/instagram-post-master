import React, { useState } from 'react';
import { Persona, PersonaBattleResult } from '../types';
import { PERSONAS } from '../data/personas';
import { runPersonaBattleApi } from '../services/api';
import { Shuffle, Sparkles, ArrowRight, TrendingUp, RefreshCw, Copy, Check } from 'lucide-react';

interface PersonaBattleLabProps {
  onSelectPersonaAndTopic: (persona: Persona, topic: string) => void;
}

export const PersonaBattleLab: React.FC<PersonaBattleLabProps> = ({
  onSelectPersonaAndTopic,
}) => {
  const [battleTopic, setBattleTopic] = useState('Rebuilding your entire life after a catastrophic loss');
  const [isLoading, setIsLoading] = useState(false);
  const [battleResult, setBattleResult] = useState<PersonaBattleResult | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleRunBattle = async (topicToRun?: string) => {
    const topic = topicToRun || battleTopic;
    if (!topic.trim()) return;

    setIsLoading(true);
    try {
      const res = await runPersonaBattleApi(topic);
      setBattleResult(res);
    } catch (err) {
      console.error('Battle error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    handleRunBattle();
  }, []);

  const sampleIdeas = [
    'Rebuilding your entire life after a catastrophic loss',
    'Why shallow social crowds silently destroy deep creative work',
    'The 5:00 AM brutal cold truth about self-discipline',
    'The art of mental stillness in a noisy, hyper-connected world',
    'The manufactured lie society told our generation about traditional careers',
    'Looking at distant galaxies and realizing the insignificance of our daily stress',
  ];

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-purple-400 font-semibold">MULTI_CHANNEL_A_B_TESTING</span>
              <span aria-hidden="true">·</span>
              <span>6 Personas Simulated Concurrently</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Cross-Persona A/B Battle Lab (6 Accounts Tested Simultaneously)
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              The exact same idea resonates completely differently when adapted for Dark/Lonely, High-Energy Dopamine, Raw Fitness Discipline, Zen Minimalist, Anti-System Rebel, or Ethereal Dreamer. Compare hooks and predicted Explore velocity side-by-side.
            </p>
          </div>
        </div>

        {/* Input Form */}
        <div className="mt-6 pt-5 border-t border-neutral-800 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={battleTopic}
              onChange={(e) => setBattleTopic(e.target.value)}
              placeholder="Enter any raw topic or narrative concept..."
              className="flex-1 px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-neutral-100 focus:outline-none focus:border-purple-500/70"
            />
            <button
              onClick={() => handleRunBattle()}
              disabled={isLoading || !battleTopic.trim()}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-neutral-100 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Simulating 6 Channels...</span>
                </>
              ) : (
                <>
                  <Shuffle className="w-4 h-4" />
                  <span>Run 6-Persona Battle</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Idea Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs text-neutral-400 shrink-0 font-mono">Presets:</span>
            {sampleIdeas.map((idea, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setBattleTopic(idea);
                  handleRunBattle(idea);
                }}
                className="text-xs px-3 py-1 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-neutral-300 hover:text-neutral-100 border border-neutral-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                {idea}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Comparison Grid (All 6 Personas) */}
      {battleResult && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              <span>Comparative Performance for: "{battleResult.topic}"</span>
            </h3>
            <span className="text-xs text-neutral-400 font-mono">
              RANKED_BY_EXPLORE_PROBABILITY
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {battleResult.results.map((res, idx) => {
              const matchedPersona =
                PERSONAS.find((p) => p.id === res.personaId) || PERSONAS[0];

              return (
                <div
                  key={idx}
                  className="bg-neutral-900/60 p-5 rounded-2xl border border-neutral-800/80 hover:border-neutral-700 transition-all flex flex-col justify-between space-y-4 relative overflow-hidden"
                >
                  <div
                    className="absolute top-0 right-0 w-32 h-1 rounded-bl"
                    style={{ backgroundColor: matchedPersona.accentColor }}
                  />

                  <div>
                    {/* Persona Header */}
                    <div className="flex items-center justify-between border-b border-neutral-850 pb-3">
                      <div>
                        <h4 className="text-sm font-bold text-neutral-100">
                          {matchedPersona.name}
                        </h4>
                        <span className="text-[11px] text-neutral-400 font-persian" dir="rtl">
                          {matchedPersona.persianTitle}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-emerald-400 block">
                          {res.predictedExploreScore}%
                        </span>
                        <span className="text-[9px] text-neutral-500 font-mono">EXPLORE PROBABILITY</span>
                      </div>
                    </div>

                    {/* Persian Artwork Hook Preview */}
                    <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-850 my-3 space-y-1.5">
                      <span className="text-[10px] text-neutral-500 font-mono block">ARTWORK HOOK (FA):</span>
                      <p className="text-xs font-bold text-neutral-100 font-persian text-right leading-relaxed" dir="rtl">
                        {res.persianHook}
                      </p>
                      <p className="text-[11px] text-neutral-400 font-english italic text-left" dir="ltr">
                        "{res.englishSubtitle}"
                      </p>
                    </div>

                    {/* Vibe & Style Meta */}
                    <div className="space-y-1.5 text-xs text-neutral-300">
                      <div>🎨 <strong>Visual Style:</strong> <span className="text-neutral-400">{res.visualStyle}</span></div>
                      <div>🎵 <strong>Audio:</strong> <span className="text-neutral-400 font-mono text-[11px]">{res.musicVibe}</span></div>
                      <div className="pt-1 text-emerald-400">
                        ⚡ <strong>Explore Trigger:</strong> {res.whyItVirals}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-neutral-850 flex items-center justify-between">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(`${res.persianHook}\n${res.englishSubtitle}`);
                        setCopiedIndex(idx);
                        setTimeout(() => setCopiedIndex(null), 2000);
                      }}
                      className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
                    >
                      {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copy Hook</span>
                    </button>

                    <button
                      onClick={() => onSelectPersonaAndTopic(matchedPersona, battleResult.topic)}
                      className="px-3 py-1.5 text-xs font-bold bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Load into Studio</span>
                      <ArrowRight className="w-3.5 h-3.5 text-rose-400" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
