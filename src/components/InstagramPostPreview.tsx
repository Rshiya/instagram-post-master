import React, { useState } from 'react';
import { PostPackage, AspectRatio, Persona } from '../types';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Music2,
  Play,
  Pause,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';

interface InstagramPostPreviewProps {
  post: PostPackage | null;
  activePersona: Persona;
}

export const InstagramPostPreview: React.FC<InstagramPostPreviewProps> = ({
  post,
  activePersona,
}) => {
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(post?.aspectRatio || '4:5');
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(4821);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [showSafeZones, setShowSafeZones] = useState(false);
  const [captionMode, setCaptionMode] = useState<'english' | 'persian'>('english');
  const [copiedCaption, setCopiedCaption] = useState(false);

  React.useEffect(() => {
    if (post) {
      setAspectRatio(post.aspectRatio);
      setActiveSlide(0);
    }
  }, [post]);

  if (!post) {
    return (
      <div className="bg-neutral-900/40 border border-neutral-800 rounded-xl p-12 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center mx-auto text-neutral-400">
          <Heart className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-neutral-200">
            No Post Generated Yet
          </h3>
          <p className="text-xs text-neutral-400 max-w-md mx-auto">
            Head over to the Prompt Studio to generate your first viral package. The simulated Persian artwork canvas and live Instagram layout will appear here.
          </p>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const slides = post.carouselSlides || [];
  const currentSlideData = slides[activeSlide];

  const aspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16] max-w-[340px]'
      : aspectRatio === '1:1'
      ? 'aspect-[1/1] max-w-[440px]'
      : 'aspect-[4/5] max-w-[420px]';

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-neutral-300">Canvas Ratio:</span>
          <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-800">
            {(['4:5', '9:16', '1:1'] as AspectRatio[]).map((ratio) => (
              <button
                key={ratio}
                onClick={() => setAspectRatio(ratio)}
                className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${
                  aspectRatio === ratio
                    ? 'bg-neutral-800 text-neutral-100 font-bold shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {ratio === '4:5' ? '4:5 Feed' : ratio === '9:16' ? '9:16 Reels' : '1:1 Square'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className={`px-3 py-1.5 text-xs rounded-lg border flex items-center gap-1.5 transition-colors cursor-pointer ${
              isAnimating
                ? 'bg-rose-950/40 text-rose-300 border-rose-800/80'
                : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-neutral-200'
            }`}
          >
            {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAnimating ? 'Pause Motion Simulation' : 'Play Motion Simulation'}</span>
          </button>

          <button
            onClick={() => setShowSafeZones(!showSafeZones)}
            className={`px-3 py-1.5 text-xs rounded-lg border flex items-center gap-1.5 transition-colors cursor-pointer ${
              showSafeZones
                ? 'bg-sky-950/40 text-sky-300 border-sky-800/80'
                : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-neutral-200'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Safe Zones</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Instagram Phone Canvas + Live Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Instagram Device Canvas */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[440px] bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden relative">
            {/* Phone Top Notch bar */}
            <div className="h-4 bg-neutral-950 flex items-center justify-center pt-2">
              <div className="w-16 h-1 rounded-full bg-neutral-800" />
            </div>

            {/* Instagram Post Header */}
            <div className="p-3.5 flex items-center justify-between border-b border-neutral-900 bg-neutral-950">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-neutral-950 shadow-inner"
                  style={{ backgroundColor: activePersona.accentColor }}
                >
                  {activePersona.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-neutral-200">
                      @{activePersona.id}_official
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 inline-block" />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-400 font-mono">
                    <span>{activePersona.name}</span>
                  </div>
                </div>
              </div>

              {/* Audio Attribution Sticker Tag */}
              <div className="flex items-center gap-1 text-[10px] text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded-md border border-neutral-800">
                <Music2 className="w-3 h-3 text-rose-400 animate-pulse" />
                <span className="truncate max-w-[110px]">{post.soundDesign.trackNameVibe}</span>
              </div>
            </div>

            {/* The Visual Artwork Canvas (Persian Artwork + Minimal English) */}
            <div className="relative bg-neutral-900 flex items-center justify-center overflow-hidden">
              <div
                className={`w-full ${aspectClass} relative overflow-hidden bg-neutral-950 flex flex-col justify-between p-6 select-none`}
              >
                {/* Background Artwork Layer with Subtle Parallax */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 transition-transform duration-1000 ${
                    isAnimating ? 'scale-105' : 'scale-100'
                  }`}
                />

                {/* Persona Ambient Lighting Accent */}
                <div
                  className={`absolute -top-1/4 -right-1/4 w-3/4 h-3/4 rounded-full opacity-25 blur-3xl pointer-events-none transition-all duration-1000 ${
                    isAnimating ? 'scale-110 opacity-30' : 'scale-90 opacity-20'
                  }`}
                  style={{ backgroundColor: activePersona.accentColor }}
                />

                {/* Subtle Film Grain Overlay */}
                <div
                  className="absolute inset-0 opacity-15 pointer-events-none bg-repeat"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                    backgroundSize: '8px 8px',
                  }}
                />

                {/* Safe Zone Overlay */}
                {showSafeZones && (
                  <div className="absolute inset-0 border-2 border-dashed border-rose-500/40 pointer-events-none z-20 flex flex-col justify-between p-4 text-[10px] font-mono text-rose-400">
                    <div className="bg-rose-950/80 px-2 py-0.5 rounded w-max">TOP SAFE ZONE (Story Header)</div>
                    <div className="bg-rose-950/80 px-2 py-0.5 rounded w-max self-end">RIGHT INTERACTION ZONE</div>
                    <div className="bg-rose-950/80 px-2 py-0.5 rounded w-max">BOTTOM SAFE ZONE (Caption & CTA)</div>
                  </div>
                )}

                {/* Carousel Page Counter */}
                {slides.length > 0 && (
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <span className="bg-neutral-950/80 px-2 py-0.5 rounded border border-neutral-800">
                      {activeSlide + 1} / {slides.length}
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">
                      {activePersona.name}
                    </span>
                  </div>
                )}

                {/* Center Content: Persian Artwork Typography in Vazirmatn */}
                <div className="relative z-10 my-auto text-center space-y-4 px-2">
                  {/* Minimal English Subtitle / Kicker */}
                  <div className="text-center">
                    <span className="text-[11px] font-medium tracking-widest uppercase font-english text-neutral-400 block mb-1">
                      {currentSlideData ? currentSlideData.headlineEnglish : post.hookEnglish}
                    </span>
                    <div
                      className="w-8 h-0.5 mx-auto opacity-60"
                      style={{ backgroundColor: activePersona.accentColor }}
                    />
                  </div>

                  {/* Primary Persian Hook in Vazirmatn */}
                  <h3
                    className="text-lg sm:text-xl font-bold text-neutral-100 font-persian leading-snug tracking-tight text-center drop-shadow-md"
                    dir="rtl"
                  >
                    {currentSlideData ? currentSlideData.headlinePersian : post.hookPersian}
                  </h3>

                  {/* Slide Body if in carousel mode */}
                  {currentSlideData && (
                    <p
                      className="text-xs text-neutral-300 font-persian leading-relaxed text-center max-w-xs mx-auto drop-shadow"
                      dir="rtl"
                    >
                      {currentSlideData.bodyPersian}
                    </p>
                  )}

                  {/* Motion Prompt Watermark Cue */}
                  <div className="pt-2 text-[10px] text-neutral-500 font-mono tracking-wider">
                    [AE_PARALLAX_LOOP · 2.5D_DEPTH]
                  </div>
                </div>

                {/* Bottom Signature Line: Universal Consistency */}
                <div className="relative z-10 pt-3 border-t border-neutral-800/80 text-center">
                  <p className="text-[11px] font-bold text-neutral-300 font-persian" dir="rtl">
                    {post.signatureSignoff}
                  </p>
                </div>

                {/* Carousel Left/Right Buttons */}
                {slides.length > 1 && (
                  <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between pointer-events-none z-10">
                    <button
                      type="button"
                      disabled={activeSlide === 0}
                      onClick={() => setActiveSlide((prev) => Math.max(0, prev - 1))}
                      className="w-8 h-8 rounded-full bg-neutral-950/80 hover:bg-neutral-900 text-neutral-200 flex items-center justify-center pointer-events-auto border border-neutral-800 disabled:opacity-20 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={activeSlide === slides.length - 1}
                      onClick={() => setActiveSlide((prev) => Math.min(slides.length - 1, prev + 1))}
                      className="w-8 h-8 rounded-full bg-neutral-950/80 hover:bg-neutral-900 text-neutral-200 flex items-center justify-center pointer-events-auto border border-neutral-800 disabled:opacity-20 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Instagram Post Action Buttons */}
            <div className="p-3.5 bg-neutral-950 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleLike}
                    className="text-neutral-200 hover:text-rose-500 transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                    />
                  </button>
                  <button className="text-neutral-200 hover:text-neutral-400 transition-colors cursor-pointer">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                  <button className="text-neutral-200 hover:text-neutral-400 transition-colors cursor-pointer">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className="text-neutral-200 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  <Bookmark
                    className={`w-5 h-5 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`}
                  />
                </button>
              </div>

              {/* Likes Count */}
              <div className="text-xs font-semibold text-neutral-200 font-mono">
                {likeCount.toLocaleString()} likes
              </div>

              {/* Caption Switcher Bar */}
              <div className="flex items-center gap-2 pt-1 border-t border-neutral-900">
                <span className="text-[10px] text-neutral-500 font-mono">CAPTION_PREVIEW:</span>
                <button
                  onClick={() => setCaptionMode('english')}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded cursor-pointer ${
                    captionMode === 'english'
                      ? 'bg-neutral-800 text-neutral-100 font-bold'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  Trending English 🔥
                </button>
                <button
                  onClick={() => setCaptionMode('persian')}
                  className={`text-[10px] font-persian px-2 py-0.5 rounded cursor-pointer ${
                    captionMode === 'persian'
                      ? 'bg-neutral-800 text-neutral-100 font-bold'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  فارسی عمیق
                </button>
              </div>

              {/* Caption Preview Area */}
              <div className="text-xs text-neutral-300 leading-relaxed">
                <span className="font-bold text-neutral-100 mr-1.5 font-mono">
                  @{activePersona.id}_official
                </span>
                {captionMode === 'english' ? (
                  <span className="line-clamp-3 font-english">
                    {post.trendyEnglishCaption || post.bodyEnglish}
                  </span>
                ) : (
                  <span className="line-clamp-3 font-persian" dir="rtl">
                    {post.bodyPersian}
                  </span>
                )}
              </div>

              {/* Audio Attribution Footer */}
              <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[11px] text-neutral-400">
                <div className="flex items-center gap-1.5 truncate">
                  <Music2 className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="truncate">{post.soundDesign.trackNameVibe} · {post.soundDesign.bpm} BPM</span>
                </div>
                <span className="text-emerald-400 text-[10px] font-mono">NO_COPYRIGHT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Technical Specs & Copy Blueprint */}
        <div className="lg:col-span-5 space-y-6">
          {/* Audio & Song Curation */}
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block" />
                <h4 className="text-xs font-bold text-neutral-200">
                  Copyright-Free Audio Match
                </h4>
              </div>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero Strike Verified</span>
              </span>
            </div>

            <div className="bg-neutral-950 p-3.5 rounded-lg border border-neutral-850 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-100 font-mono">
                  {post.soundDesign.trackNameVibe}
                </span>
                <span className="text-xs text-rose-400 font-mono font-semibold">
                  {post.soundDesign.bpm} BPM
                </span>
              </div>
              <p className="text-[11px] text-neutral-400">
                Source: <strong className="text-neutral-300">{post.soundDesign.copyrightFreeSource}</strong>
              </p>
              <p className="text-[11px] text-neutral-400 font-persian text-right" dir="rtl">
                هماهنگی بیت دراپ: <span className="text-neutral-300">{post.soundDesign.dropTiming}</span>
              </p>
              <div className="mt-2 pt-2 border-t border-neutral-900">
                <span className="text-[10px] text-neutral-500 font-mono block mb-1">
                  INSTAGRAM / YOUTUBE SEARCH QUERY:
                </span>
                <code className="text-xs text-sky-400 bg-neutral-900 px-2 py-1 rounded block select-all font-mono">
                  {post.soundDesign.searchQuery}
                </code>
              </div>
            </div>
          </div>

          {/* Visual Generation Prompt Ready to Copy */}
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-neutral-200 font-mono">
                IMAGE_PROMPT ({aspectRatio})
              </h4>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(post.refinedPromptData?.refinedPrompt || post.visualPrompt);
                  setCopiedCaption(true);
                  setTimeout(() => setCopiedCaption(false), 2000);
                }}
                className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
              >
                {copiedCaption ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Prompt</span>
              </button>
            </div>
            <div className="bg-neutral-950 p-3.5 rounded-lg border border-neutral-850 text-xs font-mono text-neutral-300 leading-relaxed max-h-36 overflow-y-auto select-all">
              {post.refinedPromptData?.refinedPrompt || post.visualPrompt}
            </div>
          </div>

          {/* Speed Ramp & After Effects Highlights */}
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-neutral-200">
              Fast-Paced Speed Ramp Blueprint
            </h4>
            <div className="bg-neutral-950 p-3.5 rounded-lg border border-neutral-850 space-y-2 text-xs text-neutral-300">
              <p className="leading-relaxed">
                ⚡ {post.afterEffectsBlueprint.speedRamping}
              </p>
              <div className="pt-2 border-t border-neutral-900 text-[11px] text-neutral-400 font-mono">
                RENDER PRESET: {post.afterEffectsBlueprint.renderSettings}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
