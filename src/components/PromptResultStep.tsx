import React, { useState, useEffect } from 'react';
import { PostPackage, AccountProfile, RefinedPromptData } from '../types';
import { refineImagePrompt } from '../services/api';
import {
  Sparkles,
  Camera,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Wand2,
  CheckCircle2,
  Sliders,
  Layers,
  Heart,
  MessageCircle,
  Bookmark,
  Send,
  Music2,
  Film,
} from 'lucide-react';

interface PromptResultStepProps {
  post: PostPackage;
  currentAccount: AccountProfile;
  onUpdateRefinedPrompt: (refinedData: RefinedPromptData) => void;
  onProceedToHacks: () => void;
  onBack: () => void;
}

export const PromptResultStep: React.FC<PromptResultStepProps> = ({
  post,
  currentAccount,
  onUpdateRefinedPrompt,
  onProceedToHacks,
  onBack,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isRefining, setIsRefining] = useState(false);
  const [captionMode, setCaptionMode] = useState<'trendy_english' | 'persian'>('trendy_english');

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Automatically trigger AI Double-Check if not yet refined
  useEffect(() => {
    if (!post.refinedPromptData && !isRefining) {
      setIsRefining(true);
      refineImagePrompt({
        originalPrompt: post.visualPrompt,
        aspectRatio: post.aspectRatio,
        targetEngine: 'Midjourney v6.1 / Gemini Image',
      })
        .then((data) => {
          onUpdateRefinedPrompt(data);
        })
        .finally(() => {
          setIsRefining(false);
        });
    }
  }, [post.id]);

  const refined = post.refinedPromptData;

  return (
    <div className="max-w-5xl mx-auto space-y-8 z-10 relative">
      {/* Top Breadcrumbs */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Trend Scouting</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
          <span className="text-neutral-500">STEP 3 OF 4</span>
          <span aria-hidden="true">·</span>
          <span className="text-purple-400 font-semibold">AI_DOUBLE_CHECKED_PROMPT</span>
        </div>
      </div>

      {/* AI Double-Check Verification Banner */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-semibold">STAGE 2 COMPLETED: DUAL-INSTANCE AUDIT</span>
              <span aria-hidden="true">·</span>
              <span>Account: {currentAccount.handle}</span>
            </div>

            <h2 className="text-2xl font-bold text-neutral-100 tracking-tight">
              AI Double-Checked Visual Prompt & Content
            </h2>

            <p className="text-xs text-neutral-300 max-w-2xl leading-relaxed pt-1">
              Your prompt was generated and double-checked by a second Gemini instance to ensure photorealistic optics, proper lighting, and reserved negative space for bold English typography and technical HUD graphics.
            </p>
          </div>

          <button
            onClick={onProceedToHacks}
            className="px-6 py-3 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-neutral-950 font-bold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-all cursor-pointer self-start md:self-auto shrink-0"
          >
            <span>Audience Hacks & Checklist (Step 4)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* The Master Image Prompt Card (Double-Checked) */}
      <div className="bg-neutral-900/70 border border-purple-900/60 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-950 border border-purple-800/80 flex items-center justify-center text-purple-400">
              <Wand2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-neutral-100">
                Double-Checked Master Image Prompt (Ready for Midjourney / Gemini)
              </h3>
              <span className="text-xs text-purple-400 font-mono">
                {isRefining ? 'Second Gemini instance is refining optics...' : 'Enhanced with ARRI Alexa, Cooke Anamorphic, and Portra grain'}
              </span>
            </div>
          </div>

          <button
            onClick={() => handleCopy(refined?.refinedPrompt || post.visualPrompt, 'master_prompt')}
            className="px-4 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-500 text-neutral-950 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            {copiedKey === 'master_prompt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy Master Image Prompt</span>
          </button>
        </div>

        {/* Prompt Text Box */}
        <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-850 font-mono text-xs text-neutral-200 leading-relaxed select-all">
          {refined ? refined.refinedPrompt : post.visualPrompt}
        </div>

        {/* Optical Director Notes if refined */}
        {refined && (
          <div className="pt-2 border-t border-neutral-850 space-y-2">
            <span className="text-xs font-mono text-neutral-400 block">
              WHY THIS PROMPT WAS UPGRADED BY AI DOUBLE-CHECK:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300">
              {refined.refinementNotes.map((note, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-neutral-950/60 p-2 rounded-lg border border-neutral-850">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-relaxed">{note}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Artwork Preview + Trendy English Caption Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Graphic Artwork Card Simulation */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-300 font-mono">
              ARTWORK_TYPOGRAPHY_PREVIEW (English Canvas)
            </span>
            <span className="text-xs text-neutral-500 font-mono">Aspect: {post.aspectRatio}</span>
          </div>

          {/* Canvas Artwork */}
          <div className="w-full aspect-[4/5] bg-neutral-950 border border-neutral-800 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Subtle Gradient Glow */}
            <div
              className="absolute -top-1/4 -right-1/4 w-3/4 h-3/4 rounded-full opacity-20 blur-3xl pointer-events-none"
              style={{ backgroundColor: currentAccount.themeColor }}
            />

            {/* Top Bar: Minimal English Subtitle */}
            <div className="relative z-10 text-center space-y-1">
              <span className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase">
                {post.hookEnglish}
              </span>
              <div
                className="w-8 h-0.5 mx-auto opacity-70"
                style={{ backgroundColor: currentAccount.themeColor }}
              />
            </div>

            {/* Center: English Headline in Plus Jakarta Sans */}
            <div className="relative z-10 text-center my-auto px-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-100 font-sans leading-snug drop-shadow-lg">
                {post.hookEnglish || post.hookPersian}
              </h3>
              <p className="text-[10px] text-neutral-500 font-mono mt-3">
                [Plus Jakarta Sans Bold · 2.5D Parallax Ready]
              </p>
            </div>

            {/* Bottom: Signature Mark */}
            <div className="relative z-10 pt-3 border-t border-neutral-850 text-center">
              <p className="text-xs font-bold text-neutral-300 font-mono">
                {currentAccount.signatureSignoff}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Use this on-screen English text overlay in Photoshop / Premiere / After Effects</span>
            <button
              onClick={() => handleCopy(`${post.hookEnglish}`, 'en_hook')}
              className="text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer font-mono text-[11px]"
            >
              {copiedKey === 'en_hook' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Hook Text</span>
            </button>
          </div>
        </div>

        {/* Right: Caption Deck (Explore Caption / Client Pitch) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-300 font-mono">
              VIRAL_CAPTION_DECK
            </span>

            <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-800">
              <button
                type="button"
                onClick={() => setCaptionMode('trendy_english')}
                className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${
                  captionMode === 'trendy_english'
                    ? 'bg-neutral-800 text-neutral-100 font-bold'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Viral Explore Caption 🔥
              </button>
              <button
                type="button"
                onClick={() => setCaptionMode('persian')}
                className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${
                  captionMode === 'persian'
                    ? 'bg-neutral-800 text-neutral-100 font-bold'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Client Lead Magnet 💼
              </button>
            </div>
          </div>

          <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 space-y-4">
            <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-850">
              {captionMode === 'trendy_english' ? (
                <div className="space-y-3 font-english text-xs text-neutral-200 leading-relaxed whitespace-pre-line">
                  {post.trendyEnglishCaption || post.bodyEnglish}
                  <div className="pt-2 border-t border-neutral-900 text-rose-400 font-mono text-[11px]">
                    {currentAccount.signatureSignoff}
                  </div>
                </div>
              ) : (
                <div className="space-y-3 font-english text-xs text-neutral-200 leading-relaxed whitespace-pre-line">
                  {post.bodyPersian || post.bodyEnglish}
                  <div className="pt-2 border-t border-neutral-900 text-cyan-400 font-mono text-xs font-semibold">
                    {currentAccount.signatureSignoff}
                  </div>
                </div>
              )}
            </div>

            {/* Hashtag Stack */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono text-neutral-500">EXPLORE_HASHTAGS:</span>
              <div className="text-xs font-mono text-sky-400 truncate bg-neutral-950 p-2.5 rounded-lg border border-neutral-850">
                {post.algorithmHaunt.hashtagTiers.broadExplore.join(' ')} {post.algorithmHaunt.hashtagTiers.nichePersian.join(' ')}
              </div>
            </div>

            {/* Copy Button */}
            <button
              onClick={() => {
                const fullText =
                  captionMode === 'trendy_english'
                    ? `${post.trendyEnglishCaption || post.bodyEnglish}\n\n${currentAccount.signatureSignoff}\n\n${post.algorithmHaunt.hashtagTiers.broadExplore.join(' ')}`
                    : `${post.bodyPersian || post.bodyEnglish}\n\n${currentAccount.signatureSignoff}\n\n${post.algorithmHaunt.hashtagTiers.broadExplore.join(' ')}`;
                handleCopy(fullText, 'caption_full');
              }}
              className="w-full py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 font-medium text-xs rounded-xl border border-neutral-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedKey === 'caption_full' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Selected Caption & Hashtags</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
