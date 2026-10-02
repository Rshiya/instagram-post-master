import React, { useState } from 'react';
import { PostPackage, RefinedPromptData, AspectRatio } from '../types';
import { refineImagePrompt } from '../services/api';
import {
  Wand2,
  Sparkles,
  Camera,
  Layers,
  Copy,
  Check,
  RefreshCw,
  Sliders,
  CheckCircle2,
  Eye,
  Shield,
  Film,
} from 'lucide-react';

interface PromptRefinerProps {
  post: PostPackage | null;
  onUpdateRefinedPrompt: (refinedData: RefinedPromptData) => void;
}

export const PromptRefiner: React.FC<PromptRefinerProps> = ({
  post,
  onUpdateRefinedPrompt,
}) => {
  const [userNotes, setUserNotes] = useState('');
  const [stylePreset, setStylePreset] = useState('Cinematic 35mm Neo-Noir');
  const [targetEngine, setTargetEngine] = useState('Midjourney v6.1');
  const [isRefining, setIsRefining] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!post) {
    return (
      <div className="bg-neutral-900/40 border border-neutral-800 rounded-xl p-10 text-center space-y-3">
        <Camera className="w-8 h-8 text-neutral-500 mx-auto" />
        <h3 className="text-sm font-semibold text-neutral-200">No Post Generated Yet</h3>
        <p className="text-xs text-neutral-400 max-w-sm mx-auto">
          Generate a post package in the Prompt Studio first to activate the Gemini Level-2 Prompt Refiner.
        </p>
      </div>
    );
  }

  const refinedData = post.refinedPromptData;

  const handleCopy = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleRunRefinement = async () => {
    setIsRefining(true);
    try {
      const result = await refineImagePrompt({
        originalPrompt: post.visualPrompt,
        userNotes: userNotes.trim() || undefined,
        stylePreset,
        aspectRatio: post.aspectRatio,
        targetEngine,
      });
      onUpdateRefinedPrompt(result);
    } catch (err) {
      console.error('Refinement error:', err);
    } finally {
      setIsRefining(false);
    }
  };

  const presets = [
    'Cinematic 35mm Neo-Noir',
    'High-End Architectural Minimalist',
    'Moody Cyberpunk Street Grain',
    'Editorial Fashion & Portrait',
    'Cosmic Ethereal Dreamscape',
    'Raw Documentary 16mm Film',
  ];

  const quickNotesSuggestions = [
    'Add anamorphic lens flares and volumetric rain reflections',
    'Enhance dramatic chiaroscuro Rembrandt lighting with warm tungsten backlight',
    'Ensure upper 35% is clear negative space for high-contrast English typography overlay',
    'Emulate analog Kodak Portra 800 grain with organic skin micro-texture',
    'Switch camera angle to a low-angle Dutch tilt with deep perspective lines',
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-purple-400 font-semibold">GEMINI_LEVEL_2_REFINER</span>
              <span aria-hidden="true">·</span>
              <span>Optical Director & Cinematography Engine</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Level-2 Optical Prompt Refinement Engine
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              A second instance of Gemini audits the base prompt, optimizes camera body, focal length, volumetric lighting, and tactile film textures, and reserves dedicated negative space for your high-contrast typography and technical overlays.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
            <span>ASPECT: {post.aspectRatio}</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400">ENGINE: {targetEngine}</span>
          </div>
        </div>
      </div>

      {/* Refinement Control Deck */}
      <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-neutral-200 uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-purple-400" />
            <span>Refinement Directives & Style Tuning</span>
          </h3>
          <span className="text-xs text-neutral-500">Dual-Pass AI Architecture</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Style Preset Selector */}
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Cinematography & Style Preset
            </label>
            <select
              value={stylePreset}
              onChange={(e) => setStylePreset(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-200 focus:outline-none focus:border-purple-500/70"
            >
              {presets.map((preset) => (
                <option key={preset} value={preset}>
                  {preset}
                </option>
              ))}
            </select>
          </div>

          {/* Target Engine */}
          <div>
            <label className="block text-xs font-medium text-neutral-300 mb-1.5">
              Target Image Generator
            </label>
            <select
              value={targetEngine}
              onChange={(e) => setTargetEngine(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-200 focus:outline-none focus:border-purple-500/70"
            >
              <option value="Midjourney v6.1">Midjourney v6.1 (Recommended)</option>
              <option value="Google Gemini 3.1 Flash Image">Google Gemini 3.1 Flash Image</option>
              <option value="Nano Banana / Imagen 3">Nano Banana / Imagen 3</option>
              <option value="Stable Diffusion XL">Stable Diffusion XL / Flux.1</option>
            </select>
          </div>
        </div>

        {/* User Notes Input */}
        <div>
          <label className="block text-xs font-medium text-neutral-300 mb-1.5">
            Director Notes & Additional Instructions (Optional)
          </label>
          <input
            type="text"
            value={userNotes}
            onChange={(e) => setUserNotes(e.target.value)}
            placeholder="e.g. Add moody neon reflections on wet asphalt, emphasize low-key lighting, make skin texture hyper-realistic..."
            className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-200 focus:outline-none focus:border-purple-500/70 placeholder:text-neutral-600"
          />

          {/* Quick Suggestions Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mt-2.5 scrollbar-none">
            <span className="text-[11px] text-neutral-500 shrink-0">Quick suggestions:</span>
            {quickNotesSuggestions.map((note, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setUserNotes(note)}
                className="text-[11px] px-2.5 py-1 rounded bg-neutral-950 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-850 whitespace-nowrap transition-colors cursor-pointer"
              >
                {note}
              </button>
            ))}
          </div>
        </div>

        {/* Run Button */}
        <div className="pt-2">
          <button
            onClick={handleRunRefinement}
            disabled={isRefining}
            className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-sky-500 hover:from-purple-500 hover:to-sky-400 text-neutral-950 font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {isRefining ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-neutral-950" />
                <span>Auditing & Refining with Gemini Level-2...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-3.5 h-3.5 text-neutral-950" />
                <span>Run Level-2 Prompt Refiner</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Side-by-Side Prompt Comparison: Base vs Refined */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Base Stage-1 Prompt */}
        <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-neutral-400">STAGE_1</span>
              <span aria-hidden="true">·</span>
              <h4 className="text-xs font-bold text-neutral-300">Base Generated Prompt</h4>
            </div>
            <button
              onClick={() => handleCopy(post.visualPrompt, 'base_copy')}
              className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
            >
              {copiedField === 'base_copy' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>Copy</span>
            </button>
          </div>
          <div className="p-3.5 bg-neutral-950 rounded-lg border border-neutral-850 text-xs font-mono text-neutral-400 leading-relaxed max-h-48 overflow-y-auto select-all">
            {post.visualPrompt}
          </div>
        </div>

        {/* Refined Stage-2 Master Prompt */}
        <div className="bg-neutral-900/60 border border-purple-900/50 rounded-xl p-5 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <h4 className="text-xs font-bold text-neutral-100 flex items-center gap-1.5">
                <span>Stage-2 Refined Master Prompt</span>
                <span className="text-[10px] text-purple-400 font-mono font-normal">(Optical Grade)</span>
              </h4>
            </div>
            <button
              onClick={() =>
                handleCopy(refinedData?.refinedPrompt || post.visualPrompt, 'refined_copy')
              }
              className="px-2.5 py-1 text-xs bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-purple-800/70 rounded flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedField === 'refined_copy' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>Copy Master Prompt</span>
            </button>
          </div>

          <div className="p-3.5 bg-neutral-950 rounded-lg border border-neutral-850 text-xs font-mono text-neutral-100 leading-relaxed max-h-48 overflow-y-auto select-all">
            {refinedData ? refinedData.refinedPrompt : 'Click "Run Level-2 Prompt Refiner" above to generate the upgraded optical prompt.'}
          </div>
        </div>
      </div>

      {/* Optical Specs & Director Notes */}
      {refinedData && (
        <div className="space-y-4">
          {/* Camera Optics Bar */}
          <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
              <Camera className="w-4 h-4 text-sky-400" />
              <span className="font-bold">CAMERA_AND_OPTICAL_ARCHITECTURE</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-850">
                <span className="text-[10px] text-neutral-500 font-mono block">CAMERA BODY</span>
                <span className="text-xs text-neutral-200 font-mono font-medium truncate block">
                  {refinedData.cameraSpecs.camera}
                </span>
              </div>

              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-850">
                <span className="text-[10px] text-neutral-500 font-mono block">OPTICAL LENS</span>
                <span className="text-xs text-neutral-200 font-mono font-medium truncate block">
                  {refinedData.cameraSpecs.lens}
                </span>
              </div>

              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-850">
                <span className="text-[10px] text-neutral-500 font-mono block">APERTURE</span>
                <span className="text-xs text-rose-400 font-mono font-medium truncate block">
                  {refinedData.cameraSpecs.aperture}
                </span>
              </div>

              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-850">
                <span className="text-[10px] text-neutral-500 font-mono block">LIGHTING</span>
                <span className="text-xs text-amber-300 font-mono font-medium truncate block">
                  {refinedData.cameraSpecs.lighting}
                </span>
              </div>

              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-850">
                <span className="text-[10px] text-neutral-500 font-mono block">FILM EMULSION</span>
                <span className="text-xs text-emerald-300 font-mono font-medium truncate block">
                  {refinedData.cameraSpecs.filmStock}
                </span>
              </div>
            </div>
          </div>

          {/* Director Notes & Negative Prompt */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Director Notes */}
            <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-200">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Director Audit & Refinement Notes</span>
              </div>
              <ul className="space-y-2 text-xs text-neutral-300">
                {refinedData.refinementNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Negative Prompt & Layering Tip */}
            <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-neutral-200">Negative Prompt (Weights)</span>
                  <button
                    onClick={() => handleCopy(refinedData.negativePrompt, 'neg_copy')}
                    className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedField === 'neg_copy' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>Copy</span>
                  </button>
                </div>
                <div className="p-2.5 bg-neutral-950 rounded-lg border border-neutral-850 text-xs font-mono text-neutral-400 select-all">
                  --no {refinedData.negativePrompt}
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-850">
                <span className="text-[11px] font-mono text-sky-400 block mb-1">
                  PHOTOSHOP 2.5D PARALLAX TIP:
                </span>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {refinedData.photoshopLayeringTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
