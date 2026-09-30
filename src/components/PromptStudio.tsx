import React, { useState } from 'react';
import { Persona, AspectRatio, ContentType, PostPackage } from '../types';
import {
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  Wand2,
  Eye,
  Sliders,
  Shield,
  RefreshCw,
  Layers,
  ChevronRight,
  Flame,
} from 'lucide-react';

interface PromptStudioProps {
  activePersona: Persona;
  currentPost: PostPackage | null;
  setCurrentPost: (post: PostPackage) => void;
  onGenerate: (params: {
    topic: string;
    aspectRatio: AspectRatio;
    contentType: ContentType;
    customTone?: string;
    customSignoff?: string;
    extraInstructions?: string;
  }) => Promise<void>;
  isLoading: boolean;
  onViewPreview: () => void;
  onOpenRefiner: () => void;
}

export const PromptStudio: React.FC<PromptStudioProps> = ({
  activePersona,
  currentPost,
  setCurrentPost,
  onGenerate,
  isLoading,
  onViewPreview,
  onOpenRefiner,
}) => {
  const [topic, setTopic] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('4:5');
  const [contentType, setContentType] = useState<ContentType>('reel');
  const [customTone, setCustomTone] = useState(activePersona.signatureTone);
  const [customSignoff, setCustomSignoff] = useState(activePersona.defaultSignoff);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [extraInstructions, setExtraInstructions] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [captionViewStyle, setCaptionViewStyle] = useState<'trendy_english' | 'bilingual' | 'persian'>('trendy_english');

  // When persona changes, update customTone and customSignoff
  React.useEffect(() => {
    setCustomTone(activePersona.signatureTone);
    setCustomSignoff(activePersona.defaultSignoff);
  }, [activePersona]);

  const handleCopy = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleTopicSelect = (sample: string) => {
    setTopic(sample);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    await onGenerate({
      topic,
      aspectRatio,
      contentType,
      customTone,
      customSignoff,
      extraInstructions,
    });
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Strategy Intro */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div
          className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ backgroundColor: activePersona.accentColor }}
        />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-rose-400 font-semibold">VIRAL_ENGINE_v3</span>
              <span aria-hidden="true">·</span>
              <span>{activePersona.name} Strategy</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">Persian Artwork + Viral English Captions</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Instagram Prompt Generator & Explore Haunter
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              Engineered with Gemini to produce high-retention Persian artwork text, trendy scroll-stopping captions, 2.5D After Effects motion blueprints, and explore-ready hashtag matrices.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="px-3.5 py-2 text-xs text-neutral-300 hover:text-neutral-100 bg-neutral-800/80 hover:bg-neutral-800 border border-neutral-700/80 rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-neutral-400" />
              <span>{showAdvanced ? 'Hide Signature Settings' : 'Customize Signature Tone'}</span>
            </button>
          </div>
        </div>

        {/* Advanced Settings Drawer */}
        {showAdvanced && (
          <div className="mt-6 pt-5 border-t border-neutral-800 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5 font-mono">
                SIGNATURE_TONE (Permanent Voice Consistency)
              </label>
              <input
                type="text"
                value={customTone}
                onChange={(e) => setCustomTone(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-200 focus:outline-none focus:border-rose-500/60"
                placeholder="e.g. Philosophical, brooding, existential clarity..."
              />
              <p className="text-[11px] text-neutral-500 mt-1">
                Every generated post adheres strictly to this voice signature.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1.5 font-mono">
                SIGNATURE_SIGNOFF (Brand Stamp)
              </label>
              <input
                type="text"
                value={customSignoff}
                onChange={(e) => setCustomSignoff(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-200 focus:outline-none focus:border-rose-500/60 font-persian"
                dir="rtl"
                placeholder="Permanent closing sign-off line..."
              />
              <p className="text-[11px] text-neutral-500 mt-1">
                Appended as the definitive signature mark on all captions and graphic artwork.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Main Generation Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Topic Input Area */}
        <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label className="text-xs font-semibold text-neutral-200 flex items-center gap-2">
              <span>Post Topic & Core Narrative Idea:</span>
              <span className="text-[11px] font-normal text-rose-400">Algorithm scans hook semantics</span>
            </label>
            <span className="text-xs text-neutral-500">
              English or Persian inputs supported
            </span>
          </div>

          <div className="relative">
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Why solitude builds empires while shallow crowds drain your focus, or The harsh reality about starting over at 30..."
              className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:border-rose-500/70 focus:ring-1 focus:ring-rose-500/50 transition-all"
              required
            />
          </div>

          {/* Sample Topic Chips */}
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
              <span>Preset viral angles for {activePersona.name}:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {activePersona.sampleTopics.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTopicSelect(sample)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-neutral-100 border border-neutral-800 transition-colors font-persian text-right cursor-pointer"
                  dir="rtl"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Format & Aspect Ratio Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Aspect Ratio */}
          <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-4">
            <label className="block text-xs font-semibold text-neutral-200 mb-2">
              Post Aspect Ratio
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: '4:5', label: '4:5 Portrait', sub: 'Feed (Top Views)' },
                { id: '9:16', label: '9:16 Reels', sub: 'Vertical Video' },
                { id: '1:1', label: '1:1 Square', sub: 'Classic Carousel' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAspectRatio(item.id as AspectRatio)}
                  className={`p-2.5 rounded-lg text-center transition-all cursor-pointer ${
                    aspectRatio === item.id
                      ? 'bg-neutral-800 border border-neutral-700 text-neutral-100 font-medium'
                      : 'bg-neutral-950/60 border border-neutral-900 text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <div className="text-xs font-mono font-bold">{item.id}</div>
                  <div className="text-[10px] text-neutral-400 mt-0.5">{item.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Content Type */}
          <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-4">
            <label className="block text-xs font-semibold text-neutral-200 mb-2">
              Content Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'reel', label: 'Fast Reel', sub: '8-12s Motion' },
                { id: 'carousel', label: 'Save Carousel', sub: '5 Slides' },
                { id: 'single', label: 'Deep Loop', sub: 'Single Frame' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setContentType(item.id as ContentType)}
                  className={`p-2.5 rounded-lg text-center transition-all cursor-pointer ${
                    contentType === item.id
                      ? 'bg-neutral-800 border border-neutral-700 text-neutral-100 font-medium'
                      : 'bg-neutral-950/60 border border-neutral-900 text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <div className="text-xs font-medium">{item.label}</div>
                  <div className="text-[10px] text-neutral-400 mt-0.5 font-mono">{item.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Speed & Sound Profile */}
          <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-neutral-200 block mb-1">
                Audio & Motion Profile:
              </span>
              <p className="text-xs text-neutral-400">
                Genre: <strong className="text-neutral-200">{activePersona.soundGenre}</strong>
              </p>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                BPM Tempo: <span className="text-rose-400 font-semibold">{activePersona.typicalBPM}</span>
              </p>
            </div>
            <div className="text-[11px] text-neutral-400 mt-2 bg-neutral-950 p-2 rounded border border-neutral-850">
              ⚡ After Effects: Cut every 0.8s to keep viewer dopamine locked on Explore
            </div>
          </div>
        </div>

        {/* Generate Button Group */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            type="submit"
            disabled={isLoading || !topic.trim()}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-neutral-950 font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-neutral-950" />
                <span>Engineering Viral Package with Gemini...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 text-neutral-950" />
                <span>Generate Viral Package (Hook, Visual, AE & Hashtags)</span>
              </>
            )}
          </button>

          {currentPost && (
            <button
              type="button"
              onClick={onViewPreview}
              className="w-full sm:w-auto px-5 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-medium rounded-xl border border-neutral-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 text-rose-400" />
              <span>Simulate Live on Instagram Canvas</span>
            </button>
          )}
        </div>
      </form>

      {/* Generated Post Package Display */}
      {currentPost && (
        <div className="space-y-6 pt-6 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-mono text-emerald-400">● PACKAGE_GENERATED_SUCCESSFULLY</span>
              <h3 className="text-lg font-bold text-neutral-100 mt-0.5">
                Campaign Package: {currentPost.topic}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(JSON.stringify(currentPost, null, 2), 'all_json')}
                className="px-3 py-1.5 text-xs bg-neutral-900 hover:bg-neutral-800 text-neutral-300 rounded-lg border border-neutral-800 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedField === 'all_json' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-neutral-400" />}
                <span>Copy Full JSON</span>
              </button>
            </div>
          </div>

          {/* Hook (0-1.5s Stop-Rate) Card */}
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-400 font-mono">0-1.5s STOP-RATE HOOK</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span className="text-xs text-neutral-400">Predicted Stop Score: 96%</span>
              </div>
              <button
                onClick={() => handleCopy(`${currentPost.hookPersian}\n${currentPost.hookEnglish}`, 'hook')}
                className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
              >
                {copiedField === 'hook' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Hook</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-neutral-950/70 p-4 rounded-lg border border-neutral-850">
              <div className="text-right" dir="rtl">
                <span className="text-[11px] text-neutral-400 font-mono block mb-1">Artwork Persian Text (Vazirmatn):</span>
                <p className="text-base font-bold text-neutral-100 font-persian leading-relaxed">
                  {currentPost.hookPersian}
                </p>
              </div>

              <div className="text-left" dir="ltr">
                <span className="text-[11px] text-neutral-400 block mb-1 font-mono">Aesthetic English Subtitle:</span>
                <p className="text-sm font-medium text-neutral-300 font-english italic tracking-wide">
                  "{currentPost.hookEnglish}"
                </p>
              </div>
            </div>
          </div>

          {/* Stage-2 Prompt Refiner Callout Card */}
          <div className="bg-neutral-900/70 border border-purple-900/60 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                <h4 className="text-xs font-bold text-purple-300 font-mono">
                  LEVEL_2_PROMPT_CRITIC & REFINER READY
                </h4>
              </div>
              <p className="text-xs text-neutral-300">
                Want ultra-realistic cinematography (ARRI Alexa, Cooke Anamorphic lens, volumetric lighting)? Run the second Gemini instance to expand and refine this prompt.
              </p>
            </div>

            <button
              onClick={onOpenRefiner}
              className="px-4 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-500 text-neutral-950 rounded-lg flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Open Gemini Level-2 Refiner</span>
            </button>
          </div>

          {/* Visual AI Prompt for Midjourney / Gemini */}
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-sky-400 font-mono">IMAGE_GENERATION_PROMPT</span>
                <span className="text-neutral-500">·</span>
                <span className="text-xs text-neutral-400">Midjourney v6.1 / Gemini Image</span>
              </div>
              <button
                onClick={() => handleCopy(currentPost.refinedPromptData?.refinedPrompt || currentPost.visualPrompt, 'visual_prompt')}
                className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
              >
                {copiedField === 'visual_prompt' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Image Prompt</span>
              </button>
            </div>

            <div className="bg-neutral-950 p-3.5 rounded-lg border border-neutral-850 font-mono text-xs text-neutral-300 leading-relaxed select-all">
              {currentPost.refinedPromptData?.refinedPrompt || currentPost.visualPrompt}
            </div>
          </div>

          {/* Caption & Body with Trendy English vs Bilingual Toggle */}
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold text-neutral-200">
                  Instagram Caption Formats
                </h4>
                <span className="text-neutral-500">·</span>
                <span className="text-xs text-neutral-400">Choose your audience style</span>
              </div>

              {/* Caption Style Switcher */}
              <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-800 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setCaptionViewStyle('trendy_english')}
                  className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${
                    captionViewStyle === 'trendy_english'
                      ? 'bg-neutral-800 text-neutral-100 font-bold shadow-sm'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  Trending English 🔥
                </button>
                <button
                  type="button"
                  onClick={() => setCaptionViewStyle('bilingual')}
                  className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${
                    captionViewStyle === 'bilingual'
                      ? 'bg-neutral-800 text-neutral-100 font-bold shadow-sm'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  Bilingual Pair
                </button>
                <button
                  type="button"
                  onClick={() => setCaptionViewStyle('persian')}
                  className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${
                    captionViewStyle === 'persian'
                      ? 'bg-neutral-800 text-neutral-100 font-bold shadow-sm'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  Deep Persian
                </button>
              </div>
            </div>

            <div className="bg-neutral-950 p-4 rounded-lg border border-neutral-850 space-y-3">
              {captionViewStyle === 'trendy_english' && (
                <div className="space-y-3">
                  <div className="text-xs text-neutral-200 font-english leading-relaxed whitespace-pre-line">
                    {currentPost.trendyEnglishCaption || currentPost.bodyEnglish}
                  </div>
                  <div className="pt-2 border-t border-neutral-900 text-xs font-mono text-rose-400">
                    {currentPost.signatureSignoff}
                  </div>
                </div>
              )}

              {captionViewStyle === 'bilingual' && (
                <div className="space-y-4">
                  <div className="text-xs text-neutral-200 font-english leading-relaxed whitespace-pre-line">
                    {currentPost.trendyEnglishCaption || currentPost.bodyEnglish}
                  </div>
                  <div className="pt-3 border-t border-neutral-900 text-xs text-neutral-300 font-persian leading-relaxed whitespace-pre-line text-right" dir="rtl">
                    {currentPost.bodyPersian}
                  </div>
                  <div className="pt-2 border-t border-neutral-900 text-xs font-mono text-rose-400 text-right" dir="rtl">
                    {currentPost.signatureSignoff}
                  </div>
                </div>
              )}

              {captionViewStyle === 'persian' && (
                <div className="space-y-3 text-right" dir="rtl">
                  <div className="text-xs text-neutral-200 font-persian leading-relaxed whitespace-pre-line">
                    {currentPost.bodyPersian}
                  </div>
                  <div className="pt-2 border-t border-neutral-900 text-xs font-bold text-rose-400 font-persian">
                    {currentPost.signatureSignoff}
                  </div>
                </div>
              )}

              {/* Hashtag Stack Preview */}
              <div className="pt-3 border-t border-neutral-900 flex items-center justify-between gap-2">
                <div className="text-xs text-neutral-400 font-mono truncate">
                  {currentPost.algorithmHaunt.hashtagTiers.broadExplore.join(' ')} {currentPost.algorithmHaunt.hashtagTiers.nichePersian.join(' ')}
                </div>
                <button
                  onClick={() => {
                    const captionText =
                      captionViewStyle === 'trendy_english'
                        ? `${currentPost.trendyEnglishCaption || currentPost.bodyEnglish}\n\n${currentPost.signatureSignoff}\n\n${currentPost.algorithmHaunt.hashtagTiers.broadExplore.join(' ')}`
                        : captionViewStyle === 'bilingual'
                        ? `${currentPost.trendyEnglishCaption || currentPost.bodyEnglish}\n\n${currentPost.bodyPersian}\n\n${currentPost.signatureSignoff}\n\n${currentPost.algorithmHaunt.hashtagTiers.broadExplore.join(' ')}`
                        : `${currentPost.bodyPersian}\n\n${currentPost.signatureSignoff}\n\n${currentPost.algorithmHaunt.hashtagTiers.broadExplore.join(' ')}`;
                    handleCopy(captionText, 'full_caption');
                  }}
                  className="px-3 py-1 text-xs bg-neutral-900 hover:bg-neutral-850 text-neutral-300 rounded border border-neutral-800 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'full_caption' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Caption + Tags</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
