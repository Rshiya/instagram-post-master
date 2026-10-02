import React, { useState } from 'react';
import { PostPackage, Persona } from '../types';
import { Layers, Copy, Check, Film, Code, Sparkles, Sliders } from 'lucide-react';

interface AfterEffectsBlueprintProps {
  post: PostPackage | null;
  activePersona: Persona;
}

export const AfterEffectsBlueprint: React.FC<AfterEffectsBlueprintProps> = ({
  post,
  activePersona,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const blueprint = post?.afterEffectsBlueprint || {
    photoshopPrep: `1. Open the raw AI-generated image in Adobe Photoshop.
2. Use Select Subject or Pen Tool to cleanly isolate the main subject into a dedicated layer named [Subject_Cutout].
3. On the background layer, remove the subject and use Generative Fill or Content-Aware Fill to reconstruct a clean background plate [Background_Clean].
4. Isolate ambient atmospheric dust, volumetric light rays, or fog onto a separate layer with Screen blend mode.
5. Create the high-impact typography layer using Plus Jakarta Sans / Inter (Bold for headline, Light for value kicker / CTA).`,
    layerStack: [
      'Layer 1: Background Clean Plate (Z: +250px, Gaussian Blur: 8px)',
      'Layer 2: Ambient Particle / Fog Layer (Blend: Screen, Opacity: 15%)',
      'Layer 3: Main Subject Cutout (Z: 0px, Depth Mask applied)',
      'Layer 4: English Kinetic Hook Text (Plus Jakarta Sans Bold, Tracking -0.02em)',
      'Layer 5: Client Value Subtitle / CTA (Inter Medium)',
      'Layer 6: Cinematic Letterbox & 35mm Grain Overlay',
    ],
    animationSteps: [
      'Camera Push: Create a 35mm 3D Camera in After Effects; push Z-Position from 0 to -120px over 6 seconds with smooth Ease-Out curve.',
      'Organic Breath Loop: Apply Puppet Pin to subject chest with expression loopOut("pingpong") on a 2.5s gentle cycle.',
      'Parallax Drift: Set background plate to move at 0.3x speed relative to subject, creating genuine cinematic 2.5D depth.',
      'Kinetic Text Entrance: Reveal English headline word-by-word with staggered 0.08s opacity and scale animators.',
    ],
    speedRamping: '0:00 to 0:01 at 160% speed (instant visual pattern interrupt), settling to 100% from 0:01 to 0:05, and slowing to 70% slow-mo on the core punchline.',
    renderSettings: '1080x1350 (4:5) or 1080x1920 (9:16) at 30fps / 60fps, H.264 High Profile 4.2, 22Mbps target bitrate, Rec. 709 color space.',
  };

  const aeExpressions = [
    {
      name: 'Subtle Living Breath / Organic Pulse (Puppet Pin or Scale)',
      code: `// Paste into Scale or Puppet Pin Position:
freq = 0.4; // 2.5 second breath cycle
amplitude = 1.8;
s = Math.sin(time * freq * Math.PI * 2) * amplitude;
value + [s, s];`,
      explanation: 'Adds natural living breathing motion to prevent AI image from appearing static.',
    },
    {
      name: 'Atmospheric Light Flicker / Neon Pulse',
      code: `// Paste into Opacity of light/glow adjustment layer:
minVal = 88;
maxVal = 100;
wiggle(1.4, (maxVal - minVal) / 2) + ((maxVal + minVal) / 2) - 50;`,
      explanation: 'Simulates subtle organic environmental light fluctuations matched to your persona mood.',
    },
    {
      name: 'Seamless Endless Video Loop',
      code: `// Paste into Time Remap for seamless Instagram loop:
loopOut("cycle");`,
      explanation: 'Converts Reel into an endless loop, tricking the Instagram algorithm into registering >120% watch-time.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-sky-400 font-semibold">MOTION_LAB</span>
              <span aria-hidden="true">·</span>
              <span>Photoshop Cutout & After Effects 2.5D Architecture</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Photoshop Layering & After Effects Motion Blueprint
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              Step-by-step pipeline for turning a static AI image into an intoxicating, living Reel with 2.5D camera parallax, organic micro-movements, and fast-paced cut synchronization.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-400">Active Motion Vibe:</span>
            <span className="text-xs font-semibold text-neutral-200 bg-neutral-950 px-2.5 py-1 rounded border border-neutral-800 font-mono">
              {activePersona.name}
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Photoshop Prep + Layer Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Photoshop Layer Isolation Guide */}
        <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-400" />
              <h3 className="text-sm font-bold text-neutral-100">
                1. Photoshop Layer Isolation (Pre-Production)
              </h3>
            </div>
            <button
              onClick={() => handleCopy(blueprint.photoshopPrep, 'ps_prep')}
              className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === 'ps_prep' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Instructions</span>
            </button>
          </div>

          <div className="bg-neutral-950 p-4 rounded-lg border border-neutral-850 text-xs text-neutral-300 leading-relaxed whitespace-pre-line">
            {blueprint.photoshopPrep}
          </div>
        </div>

        {/* After Effects Layer Stack */}
        <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-rose-400" />
              <h3 className="text-sm font-bold text-neutral-100">
                2. After Effects Timeline Layer Ordering
              </h3>
            </div>
            <button
              onClick={() => handleCopy(blueprint.layerStack.join('\n'), 'layer_stack')}
              className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === 'layer_stack' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Stack</span>
            </button>
          </div>

          <div className="space-y-2">
            {blueprint.layerStack.map((layer, idx) => (
              <div
                key={idx}
                className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-850 flex items-center justify-between text-xs font-mono text-neutral-300"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="text-neutral-500">0{idx + 1}.</span>
                  <span className="truncate">{layer}</span>
                </div>
                <span className="text-[10px] text-sky-400 bg-sky-950/60 px-1.5 py-0.5 rounded border border-sky-900/60">
                  Z-DEPTH
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Animation Steps & Speed Ramp */}
      <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-neutral-100">
              3. Subtle 2.5D Parallax & Living Animation Steps
            </h3>
          </div>
          <p className="text-xs text-neutral-400">
            Keep movements subtle. Heavy motion distracts from typography; micro-camera drift and organic breathing lock the viewer's eyes onto your punchline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {blueprint.animationSteps.map((step, idx) => (
            <div key={idx} className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-rose-400 font-bold">TIMELINE_STEP_0{idx + 1}</span>
                <span className="text-neutral-500 text-[11px] font-mono">EXECUTION</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>

        {/* Speed Ramping Curve */}
        <div className="bg-neutral-950 p-5 rounded-xl border border-neutral-800 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-neutral-100 font-mono">
              FAST-PACED SPEED RAMPING FORMULA
            </h4>
            <span className="text-xs font-mono text-rose-400">ALGO_RETENTION_CUE</span>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed">
            {blueprint.speedRamping}
          </p>
          <div className="pt-2 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400 font-mono">
            <span>EXPORT: {blueprint.renderSettings}</span>
            <span className="text-emerald-400">EXPLORE_OPTIMIZED (MAX BITRATE)</span>
          </div>
        </div>
      </div>

      {/* Expressions Library for After Effects */}
      <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-neutral-100">
              Ready-to-Use After Effects Expressions (Copy & Paste)
            </h3>
          </div>
          <span className="text-xs text-neutral-500">One-click copy</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {aeExpressions.map((exp, idx) => (
            <div key={idx} className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-neutral-200 font-mono">{exp.name}</span>
                  <button
                    onClick={() => handleCopy(exp.code, `exp_${idx}`)}
                    className="text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer"
                  >
                    {copiedKey === `exp_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <pre className="p-2.5 bg-neutral-900 rounded-lg text-[11px] font-mono text-emerald-300 overflow-x-auto whitespace-pre">
                  {exp.code}
                </pre>
              </div>
              <p className="text-[11px] text-neutral-400">
                {exp.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
