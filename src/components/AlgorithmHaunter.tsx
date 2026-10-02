import React, { useState } from 'react';
import { PostPackage, Persona } from '../types';
import { TRENDING_FORMATS } from '../data/trendingFormats';
import { Flame, Copy, Check, Hash, Eye, TrendingUp, Sparkles, Zap, Cpu } from 'lucide-react';

interface AlgorithmHaunterProps {
  post: PostPackage | null;
  activePersona: Persona;
  onApplyTrendFormat: (formatId: string) => void;
}

export const AlgorithmHaunter: React.FC<AlgorithmHaunterProps> = ({
  post,
  activePersona,
  onApplyTrendFormat,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const hauntData = post?.algorithmHaunt || {
    stopRateHookScore: 97,
    retentionTactic: 'Curiosity gap at 3 seconds + seamless looping transition back to frame 1',
    commentLoopCTA: 'Comment "KEY" or "GROWTH" to trigger automated direct message sequence',
    saveTrigger: '3 actionable mental models that viewers must bookmark to revisit tomorrow',
    shareTrigger: 'A raw, vulnerable truth about modern loneliness that forces user to DM to close friends',
    fastPacedCutPacing: 'Cut every 0.8s synced with deep sub-bass drops and swoosh SFX under text',
    hiddenSeoKeywords: [
      'instagram algorithm 2026',
      'explore page viral hook',
      'gemini ai prompt generator',
      'reels growth strategy',
      'aesthetic motion editing',
      'modern web architecture',
      'fullstack freelance client acquisition',
      'aeo search engine optimization',
    ],
    hashtagTiers: {
      broadExplore: ['#explore', '#viral', '#trending', '#reels', '#instagram', '#explorepage'],
      nichePersian: ['#webdeveloper', '#aiarchitecture', '#freelancebuilder', '#techcraftsman'],
      lowCompetition: ['#aeo2026', '#luxurypenthousewiring', '#clientinboundengine'],
      signatureBrand: ['#AlgoGhost', `#${activePersona.id}_studio`, '#superintelliget'],
    },
  };

  const allHashtags = [
    ...hauntData.hashtagTiers.broadExplore,
    ...hauntData.hashtagTiers.nichePersian,
    ...hauntData.hashtagTiers.lowCompetition,
    ...hauntData.hashtagTiers.signatureBrand,
  ];

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-rose-400 font-semibold">DARK_ALGO_SEO_PROTOCOL</span>
              <span aria-hidden="true">·</span>
              <span>Instagram Explore Machine Optimization</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Explore Algorithm Haunting & SEO Growth Engine
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              The Instagram algorithm is an attention-retention calculation engine. This module optimizes your 0-1.5s stop rate, comments-per-minute velocity, bookmark multipliers, and OCR semantic keywords.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-neutral-950 p-3 rounded-xl border border-neutral-800 text-center">
            <div>
              <span className="text-[10px] text-neutral-400 block font-mono">STOP_RATE_SCORE</span>
              <span className="text-lg font-bold font-mono text-emerald-400">
                {hauntData.stopRateHookScore}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* The 4 Algorithmic Levers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Lever 1 */}
        <div className="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-400 font-mono">01 · STOP_RATE</span>
            <Zap className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <h4 className="text-xs font-bold text-neutral-100">
            0-1.5s Pattern Interrupt
          </h4>
          <p className="text-[11px] text-neutral-400 leading-relaxed">
            Visual shock or counter-intuitive claim that shatters autopilot scrolling and forces immediate pause.
          </p>
        </div>

        {/* Lever 2 */}
        <div className="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-sky-400 font-mono">02 · RETENTION</span>
            <Eye className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <h4 className="text-xs font-bold text-neutral-100">
            Curiosity Gap & Endless Loop
          </h4>
          <p className="text-[11px] text-neutral-400 leading-relaxed">
            {hauntData.retentionTactic}
          </p>
        </div>

        {/* Lever 3 */}
        <div className="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 font-mono">03 · COMMENT_LOOP</span>
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <h4 className="text-xs font-bold text-neutral-100">
            Velocity Comment Trigger
          </h4>
          <p className="text-[11px] text-neutral-400 leading-relaxed">
            {hauntData.commentLoopCTA}
          </p>
        </div>

        {/* Lever 4 */}
        <div className="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 font-mono">04 · SAVE_RATE</span>
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <h4 className="text-xs font-bold text-neutral-100">
            High Utility Bookmark Magnet
          </h4>
          <p className="text-[11px] text-neutral-400 leading-relaxed">
            {hauntData.saveTrigger}
          </p>
        </div>
      </div>

      {/* Aggressive 4-Tier Hashtag Matrix */}
      <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Hash className="w-4 h-4 text-rose-400" />
              <h3 className="text-sm font-bold text-neutral-100">
                4-Tier Stepped Hashtag Matrix (Explore Crawl Engine)
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              Random hashtags kill momentum. The algorithm crawls Tier 3 (low-competition) first, then escalates to Tier 1 explore giants once retention is verified.
            </p>
          </div>

          <button
            onClick={() => handleCopy(allHashtags.join(' '), 'all_tags')}
            className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-neutral-950 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          >
            {copiedKey === 'all_tags' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy All 4 Tiers</span>
          </button>
        </div>

        {/* The 4 Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Tier 1 */}
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-rose-400 font-mono">TIER 1 (Broad)</span>
              <span className="text-[10px] text-neutral-500 font-mono">500K - 2M Posts</span>
            </div>
            <p className="text-[11px] text-neutral-400">
              Massive global reach tags once post demonstrates high stop-rate
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {hauntData.hashtagTiers.broadExplore.map((tag, i) => (
                <span key={i} className="text-xs text-neutral-300 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tier 2 */}
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-sky-400 font-mono">TIER 2 (Niche)</span>
              <span className="text-[10px] text-neutral-500 font-mono">100K - 500K Posts</span>
            </div>
            <p className="text-[11px] text-neutral-400">
              Targeted industry & client niche tags
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {hauntData.hashtagTiers.nichePersian.map((tag, i) => (
                <span key={i} className="text-xs font-mono text-neutral-300 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tier 3 */}
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-amber-400 font-mono">TIER 3 (Low Comp)</span>
              <span className="text-[10px] text-neutral-500 font-mono">10K - 100K Posts</span>
            </div>
            <p className="text-[11px] text-neutral-400">
              Low-competition tags to establish immediate #1 rank within 30 mins
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {hauntData.hashtagTiers.lowCompetition.map((tag, i) => (
                <span key={i} className="text-xs font-mono text-neutral-300 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tier 4 */}
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-emerald-400 font-mono">TIER 4 (Brand)</span>
              <span className="text-[10px] text-neutral-500 font-mono">Signature Anchor</span>
            </div>
            <p className="text-[11px] text-neutral-400">
              Permanent account tag for long-term algorithmic indexing
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {hauntData.hashtagTiers.signatureBrand.map((tag, i) => (
                <span key={i} className="text-xs text-neutral-300 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hidden SEO Keywords & OCR Injection */}
      <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-neutral-100">
              Instagram OCR & Semantic Search Alt-Text Keywords
            </h3>
          </div>
          <button
            onClick={() => handleCopy(hauntData.hiddenSeoKeywords.join(' , '), 'seo_keys')}
            className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
          >
            {copiedKey === 'seo_keys' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy Keywords</span>
          </button>
        </div>

        <p className="text-xs text-neutral-400">
          Instagram's AI reads text in the image (OCR) and scans caption semantics to decide Explore placement. Place these exact terms in your Alt-Text field or subtle caption footer:
        </p>

        <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 flex flex-wrap gap-2">
          {hauntData.hiddenSeoKeywords.map((kw, i) => (
            <span key={i} className="text-xs font-mono text-sky-300 bg-neutral-900 px-2.5 py-1 rounded-md border border-neutral-800">
              {kw}
            </span>
          ))}
        </div>
      </div>

      {/* Algorithmic Trend Haunting Radar */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-500 animate-pulse" />
            <span>Active Viral Reel Formats (High Algorithm Affinity)</span>
          </h3>
          <span className="text-xs text-neutral-400 font-mono">TREND_RADAR_ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRENDING_FORMATS.map((tf) => (
            <div key={tf.id} className="bg-neutral-900/60 p-5 rounded-xl border border-neutral-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-neutral-100">
                    {tf.name}
                  </h4>
                  <span className="text-[11px] text-neutral-400 font-mono">{tf.persianName}</span>
                </div>
                <span className="text-xs font-mono text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-900/60">
                  EXPLORE_TRIGGER
                </span>
              </div>

              <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-850 text-xs text-neutral-200 leading-relaxed font-english">
                <strong className="text-rose-400">HOOK FORMULA:</strong> "{tf.hookStructure}"
              </div>

              <div className="space-y-1 text-[11px] text-neutral-400">
                <div>⚡ <strong>Cut Rhythm:</strong> {tf.idealCutPacing}</div>
                <div>🎯 <strong>Retention Strategy:</strong> {tf.retentionFormula}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
