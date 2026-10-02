import React, { useState } from 'react';
import { Persona } from '../types';
import { BookOpen, Copy, Check, Terminal, Sliders } from 'lucide-react';

interface MetaPromptLibraryProps {
  activePersona: Persona;
}

export const MetaPromptLibrary: React.FC<MetaPromptLibraryProps> = ({ activePersona }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [topic, setTopic] = useState('Rebuilding your entire life in silence');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const templates = [
    {
      id: 'gemini_7day',
      title: '7-Day Viral Batch Scriptwriting Prompt',
      targetModel: 'Google Gemini 3.1 Pro Preview / Flash',
      description: 'System instruction to generate 7 days of high-retention English content and freelance client acquisition funnels.',
      prompt: `[System Instruction for Gemini Pro]:
You are the elite Instagram growth director and lead viral scriptwriter for the account "@${activePersona.id}_official".
Your audience is global English-speaking builders, creators, founders, and clients looking for high-tier website, AI, and digital architecture.

BRAND SIGNATURE VOICE:
- Persona: ${activePersona.name} (${activePersona.persianTitle})
- Core Tone: ${activePersona.signatureTone}
- Mandatory Closing Signoff (MUST end every single post): "${activePersona.defaultSignoff}"
- Primary Typography: Bold High-Contrast Modern Sans (Plus Jakarta Sans / Inter)

TASK:
Generate 7 viral Instagram posts for the theme "${topic}".
For each day, provide:
1. 0-1.5s Stop-Rate Hook in English for the Graphic Canvas (max 10 words, high curiosity gap)
2. Aesthetic subtitle or value kicker for the image artwork
3. Viral English Caption with scroll-stopping 1st line, generous spacing, and strong DM / Comment conversion trigger
4. 5-Slide Carousel Breakdown (Slide 1 Hook, Slide 2 Trap, Slide 3 Revelation, Slide 4 Strategy, Slide 5 Call To Action)
5. Fast-paced After Effects editing cue (cut markers, sound drop sync)
6. Copyright-free music query & BPM
7. 4-Tier Hashtag Stack (Explore, Niche, Low-Comp, Brand Tag)
8. ManyChat / DM trigger keyword (e.g. "AUDIT" or "BLUEPRINT").

Output in clean, structured Markdown.`,
    },
    {
      id: 'midjourney_art',
      title: 'Cinematic Masterpiece Photography Prompt',
      targetModel: 'Midjourney v6.1 / Gemini 3.1 Flash Image',
      description: 'Generates hyper-realistic portrait photography with cinematic lighting and reserved negative space for English typography.',
      prompt: `Masterpiece cinematic editorial photography depicting "${topic}", formatted for Instagram 4:5 portrait aspect ratio.
Subject: Solitary figure embodying the persona "${activePersona.name}", ${activePersona.visualStyle}.
Lighting: Dramatic chiaroscuro Rembrandt lighting, warm 3200K rim light accents, soft volumetric atmospheric fog and dust motes.
Camera: Shot on Hasselblad H6D-100c with Cooke Anamorphic /i 50mm f/1.2 lens, shallow depth of field, gorgeous circular bokeh.
Color Palette: Muted desaturated slate background with striking ${activePersona.accentColor} neon reflections.
Texture: Authentic 35mm Kodak Portra 800 film grain, tactile clothing fabric weave, organic skin micro-pores.
Composition: Clean negative space in upper third specifically reserved for bold English typography and technical HUD overlay.
--ar 4:5 --v 6.1 --style raw --q 2`,
    },
    {
      id: 'after_effects_motion',
      title: 'After Effects & Video Motion Director Blueprint',
      targetModel: 'After Effects / Premiere Pro / Runway / Sora',
      description: 'Frame-by-frame director cue for 2.5D camera push, organic breathing loop, and kinetic text pacing.',
      prompt: `Create a 9-second high-retention motion loop in Adobe After Effects:
1. LAYER CUTOUT: In Photoshop, isolate subject with Select Subject; fill background with Generative Fill.
2. 2.5D PARALLAX: Place Background at Z: +300px with 10px blur. Place Subject at Z: 0px. Camera moves forward along Z-axis by 120px over 7 seconds with continuous Ease-Out curve.
3. ORGANIC BREATHING: Add Puppet Pin to subject's chest. Apply expression: wiggle(0.4, 2) on pin position for subtle living breath simulation.
4. TEXT KINETIC REVEAL: High-contrast English typography appears word-by-word (0.08s stagger per word). Value subtitle fades in softly below.
5. SPEED RAMP: 0:00 to 0:00.8 at 150% speed (instant scroll stop); 0:00.8 to 0:06 at 100% normal speed; 0:06 to 0:08 at 80% slow-mo punchline.
6. AUDIO SYNC: Hard cut on the bass drop at 0:02.2s.
7. RENDER: 1080x1350 (4:5) or 1080x1920 (9:16) H.264 24Mbps 30fps.`,
    },
    {
      id: 'manychat_dm',
      title: 'Automated DM & ManyChat Comment Funnel',
      targetModel: 'ManyChat / Instagram Direct Message Bot',
      description: 'Converts 100% of viral explore comments into active followers and leads within 3 seconds.',
      prompt: `[ManyChat Automation Funnel]:
Trigger: User comments the word "KEY" or "GROWTH" on post "${topic}".

Instant DM 1 (Sent within 2 seconds):
"Hey there! Saw your comment on "${topic}".
As promised, here is the private 3-step blueprint.
Before downloading, make sure to follow @${activePersona.id}_official so you don't miss upcoming deep drops:
👇 Access the full breakdown below:"
[Glass Button: Open Secret Blueprint]

Follow-up Message (Sent after 4 hours):
"Checking in! Did you review step 2 of the framework?
If you have any questions, reply right here—I read every DM personally."`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Intro Banner */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-emerald-400 font-semibold">PROMPT_ENGINEERING_VAULT</span>
              <span aria-hidden="true">·</span>
              <span>Gemini 3 Pro, Midjourney & Motion Blueprints</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Master Prompts for External AI Generators & Editors
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              If you prefer copying raw prompts directly into Google Gemini Pro, Midjourney, or Adobe After Effects, these battle-tested architectures are pre-synchronized with your active persona and signature voice.
            </p>
          </div>
        </div>

        {/* Dynamic Topic Input */}
        <div className="mt-5 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="text-xs text-neutral-300 whitespace-nowrap font-mono">
            CUSTOM_TOPIC_VARIABLE:
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="flex-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-200 focus:outline-none focus:border-emerald-500/70"
            placeholder="Type any custom topic to update all prompts..."
          />
        </div>
      </div>

      {/* Prompts Cards */}
      <div className="space-y-6">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 space-y-4 relative"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-neutral-100">{tpl.title}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-400 mt-1 font-mono">
                  <span>MODEL: {tpl.targetModel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-neutral-400">{tpl.description}</span>
                </div>
              </div>

              <button
                onClick={() => handleCopy(tpl.prompt, tpl.id)}
                className="px-3.5 py-1.5 text-xs font-bold bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-lg border border-neutral-700 flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
              >
                {copiedId === tpl.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Full Prompt</span>
              </button>
            </div>

            <pre className="p-4 bg-neutral-950 rounded-xl border border-neutral-850 text-xs font-mono text-neutral-300 leading-relaxed overflow-x-auto whitespace-pre-wrap select-all max-h-64">
              {tpl.prompt}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};
