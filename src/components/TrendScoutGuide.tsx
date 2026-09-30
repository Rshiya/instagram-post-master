import React, { useState } from 'react';
import { TrendGuideData, AccountProfile } from '../types';
import {
  Compass,
  Search,
  Music2,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Flame,
  CheckCircle2,
  HelpCircle,
  Wand2,
} from 'lucide-react';

interface TrendScoutGuideProps {
  trendData: TrendGuideData;
  currentAccount: AccountProfile;
  onProceedToGenerate: (finalTopic: string, userBroughtData?: string) => void;
  onBack: () => void;
  isLoading: boolean;
}

export const TrendScoutGuide: React.FC<TrendScoutGuideProps> = ({
  trendData,
  currentAccount,
  onProceedToGenerate,
  onBack,
  isLoading,
}) => {
  const [userBroughtInput, setUserBroughtInput] = useState(trendData.suggestedTopic);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleAutoFill = () => {
    setUserBroughtInput(trendData.suggestedTopic);
  };

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userBroughtInput.trim()) return;
    onProceedToGenerate(userBroughtInput.trim());
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 z-10 relative">
      {/* Top Breadcrumb Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Account Selector</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
          <span className="text-neutral-500">STEP 2 OF 4</span>
          <span aria-hidden="true">·</span>
          <span className="text-rose-400 font-semibold">TREND_SCOUT_MISSION</span>
        </div>
      </div>

      {/* Mode Spotlight & Why it Virals */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
        <div
          className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ backgroundColor: trendData.themeColor }}
        />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: trendData.themeColor }} />
              <span>CHANNEL: <strong className="text-neutral-200">{currentAccount.handle}</strong></span>
              <span aria-hidden="true">·</span>
              <span className="text-neutral-300">Vibe: {trendData.modeName}</span>
            </div>

            <h2 className="text-2xl font-bold text-neutral-100 tracking-tight">
              Trend Scouting Mission for {currentAccount.name}
            </h2>

            <p className="text-xs text-neutral-300 max-w-2xl leading-relaxed pt-1">
              💡 <strong>Why this explodes on Explore:</strong> {trendData.whyItWorksOnExplore}
            </p>

            {/* Permanent Locked Signature Badge */}
            <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded bg-neutral-950/80 border border-neutral-800 text-rose-300">
                🔒 LOCKED SIGNATURE: "{currentAccount.signatureVoice}"
              </span>
              <span className="px-2.5 py-1 rounded bg-neutral-950/80 border border-neutral-800 text-neutral-400">
                SIGNOFF: {currentAccount.signatureSignoff}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Guided Mission: What to Search & Find */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Step 1: Search Keywords */}
        <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-sky-400" />
              <h3 className="text-xs font-bold text-neutral-200 uppercase tracking-wider">
                1. Search These on Instagram Explore
              </h3>
            </div>
            <span className="text-[10px] text-neutral-500 font-mono">1-CLICK COPY</span>
          </div>

          <p className="text-xs text-neutral-400">
            Open the Instagram app Explore tab and search any of these terms to spot winning Reel formats:
          </p>

          <div className="space-y-2">
            {trendData.instagramSearchKeywords.map((kw, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 bg-neutral-950 rounded-xl border border-neutral-850 hover:border-neutral-700 transition-colors"
              >
                <span className="text-xs font-mono text-neutral-300">{kw}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(kw, `kw_${idx}`)}
                  className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === `kw_${idx}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: Audio & Sound Cues */}
        <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Music2 className="w-4 h-4 text-rose-400" />
              <h3 className="text-xs font-bold text-neutral-200 uppercase tracking-wider">
                2. Audio Tracks to Hunt
              </h3>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono">↗️ TRENDING</span>
          </div>

          <p className="text-xs text-neutral-400">
            Check the bottom-right sound icon on top Reels. Look for audio with this mood & velocity:
          </p>

          <div className="space-y-2">
            {trendData.audioSoundSearch.map((sound, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 bg-neutral-950 rounded-xl border border-neutral-850 hover:border-neutral-700 transition-colors"
              >
                <span className="text-xs font-mono text-neutral-300 truncate">{sound}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(sound, `snd_${idx}`)}
                  className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === `snd_${idx}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Hook Patterns for Inspiration */}
      <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-neutral-200 uppercase tracking-wider">
              3. Proven 0-1.5s Hook Structures to Model
            </h3>
          </div>
          <span className="text-xs text-neutral-500 font-mono">RETENTION FORMULAS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {trendData.topHookPatterns.map((hook, idx) => (
            <div
              key={idx}
              className="p-3 bg-neutral-950 rounded-xl border border-neutral-850 flex flex-col justify-between"
            >
              <p className="text-xs text-neutral-200 italic font-medium leading-relaxed">
                "{hook}"
              </p>
              <button
                type="button"
                onClick={() => setUserBroughtInput(hook)}
                className="mt-3 text-[11px] text-rose-400 hover:text-rose-300 text-left font-mono cursor-pointer flex items-center gap-1"
              >
                <span>Use as Post Topic</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bring Back to App: Topic / Hook Input */}
      <form onSubmit={handleProceed} className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-neutral-100">
              Bring Your Trend to the Generator
            </h3>
            <p className="text-xs text-neutral-400">
              Enter the topic, hook line, or angle you want to generate.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAutoFill}
            className="text-xs px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg border border-neutral-700 flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Auto-Fill Suggested Topic</span>
          </button>
        </div>

        <div className="relative">
          <textarea
            rows={3}
            value={userBroughtInput}
            onChange={(e) => setUserBroughtInput(e.target.value)}
            placeholder="e.g. Why the deepest thoughts only reveal themselves at 3 AM in complete darkness..."
            className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/50"
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs text-neutral-400">
            Target Channel: <strong className="text-neutral-200">{currentAccount.handle}</strong> ({currentAccount.name})
          </div>

          <button
            type="submit"
            disabled={isLoading || !userBroughtInput.trim()}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-neutral-950 font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <span>Generate Image Prompt & Post (Step 3)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
