import React, { useState } from 'react';
import { AccountProfile } from '../types';
import { Sparkles, Plus, Check, ArrowRight } from 'lucide-react';

interface AddPageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAccount: (account: AccountProfile) => void;
}

export const AddPageModal: React.FC<AddPageModalProps> = ({
  isOpen,
  onClose,
  onAddAccount,
}) => {
  const [handle, setHandle] = useState('');
  const [name, setName] = useState('');
  const [followers, setFollowers] = useState<number>(1000);
  const [mode, setMode] = useState('');
  const [signatureVoice, setSignatureVoice] = useState('');
  const [signatureSignoff, setSignatureSignoff] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [pinnedHashtags, setPinnedHashtags] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  if (!isOpen) return null;

  // Beginner-friendly presets
  const presets = [
    {
      id: 'tech_3d',
      title: 'Tech & 3D Web Engineering',
      handle: '@superintelliget',
      name: 'Superintelligent',
      mode: 'Tech & AI / AEO Leverage (Networking)',
      voice: 'Craftsman engineer; telecom precision meets AI, SEO, AEO & 3D leverage',
      signoff: 'From 3D websites to AI algorithms; we build the future.',
      audience: 'B2B high-ticket clients, enterprise founders, and tech visionaries',
      tags: '#3dweb #aeo2026 #aiarchitecture #telecomengineer #superintelliget',
    },
    {
      id: 'generative_3d',
      title: 'Generative 3D & Motion Art',
      handle: '@pixeljammer',
      name: 'Pixel Jammer',
      mode: 'Houdini Generative Art & Explore Visuals',
      voice: 'Hypnotic, procedural visual artist; universe-scale Houdini dynamics & ethereal AI aesthetics',
      signoff: 'Lost in cosmic particles & infinite procedural nodes.',
      audience: '3D artists, creative directors, art collectors, Explore scrollers',
      tags: '#houdini #proceduralart #generativeart #cosmicart #creativecoding',
    },
    {
      id: 'healing_diary',
      title: 'Mindful Digital Diary',
      handle: '@choosehappiness.diary',
      name: 'Choose Happiness • Digital Diary',
      mode: 'Healing, Happiness & Self-Growth Diary',
      voice: 'Gentle, soothing, deeply empathetic; mindful reflections on healing and self-worth',
      signoff: 'Today, choosing happiness is a conscious daily practice. Be kind to your journey.',
      audience: 'High-performers recovering from burnout, mindful creators, journalers',
      tags: '#digitaldiary #choosehappiness #selfgrowth #healingjourney #mindfulness',
    },
    {
      id: 'relatable_comedy',
      title: 'Viral Comedy & Dance',
      handle: '@trendvibe.dance',
      name: 'Trend Vibe & Dance Jokes',
      mode: 'Viral Dance Trends & Relatable Work Comedy',
      voice: 'Hilarious, high-energy, meme-fluent; relatable tech & freelance struggles with trending beats',
      signoff: 'Life is too serious; turn up the music, laugh at the bugs, and dance!',
      audience: 'Remote tech workers, freelancers, Gen Z creators seeking comedy',
      tags: '#dancetrends #relatablehumor #workplacecomedy #freelancerlife #trendingreels',
    },
  ];

  const applyPreset = (preset: (typeof presets)[0]) => {
    setSelectedPreset(preset.id);
    setHandle(preset.handle);
    setName(preset.name);
    setMode(preset.mode);
    setSignatureVoice(preset.voice);
    setSignatureSignoff(preset.signoff);
    setTargetAudience(preset.audience);
    setPinnedHashtags(preset.tags);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handle.trim()) return;

    const formattedHandle = handle.startsWith('@') ? handle.trim() : `@${handle.trim()}`;
    const tags = pinnedHashtags
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    const newAccount: AccountProfile = {
      id: `acc_${Date.now()}`,
      handle: formattedHandle,
      name: name.trim() || formattedHandle.replace('@', ''),
      mode: mode.trim() || 'General Growth & Viral Content',
      themeColor: '#3B82F6',
      followers: Number(followers) >= 0 ? Number(followers) : 0,
      reactionsCount: 0,
      postsCount: 0,
      streak: 1,
      signatureVoice:
        signatureVoice.trim() || 'Authentic, high-value creator sharing actionable insights',
      signatureSignoff:
        signatureSignoff.trim() || 'Building the future one post at a time.',
      targetAudience: targetAudience.trim() || 'Followers interested in this niche',
      pinnedHashtags: tags,
    };

    onAddAccount(newAccount);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-6 sm:p-7 max-w-xl w-full shadow-2xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#243144] pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#3B82F6]" />
              <span>Add Your Instagram Page</span>
            </h3>
            <p className="text-xs text-[#8C9CB2]">
              Add your page details below. Choose a beginner-friendly template or enter your own custom info.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C9CB2] hover:text-white text-xs font-mono cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Beginner-Friendly Quick Templates */}
        <div className="space-y-2">
          <span className="text-[11px] font-mono text-[#8C9CB2] uppercase block">
            Beginner-Friendly Templates (Click to Auto-fill):
          </span>
          <div className="grid grid-cols-2 gap-2">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                  selectedPreset === preset.id
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                    : 'bg-[#0B0F17] text-[#8C9CB2] hover:text-white border-[#243144] hover:border-[#3B82F6]'
                }`}
              >
                <div className="font-semibold">{preset.title}</div>
                <div className={`text-[10px] font-mono ${selectedPreset === preset.id ? 'text-blue-100' : 'text-[#8C9CB2]'}`}>
                  {preset.handle}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
                INSTAGRAM ID / HANDLE:
              </label>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@mycreatorspace"
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
                PAGE NAME:
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="My Creator Brand"
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
                FOLLOWERS COUNT:
              </label>
              <input
                type="number"
                value={followers}
                onChange={(e) => setFollowers(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
                CORE IDEA / VIBE:
              </label>
              <input
                type="text"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                placeholder="e.g. 3D Web & AI Architecture"
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              SIGNATURE STYLE & VOICE:
            </label>
            <textarea
              value={signatureVoice}
              onChange={(e) => setSignatureVoice(e.target.value)}
              placeholder="e.g. Craftsman engineer; telecom precision meets AI, SEO, AEO & 3D leverage"
              rows={2}
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              LOCKED SIGNATURE SIGNOFF:
            </label>
            <input
              type="text"
              value={signatureSignoff}
              onChange={(e) => setSignatureSignoff(e.target.value)}
              placeholder="e.g. From 3D websites to AI algorithms; we build the future."
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              TARGET AUDIENCE:
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. B2B high-ticket clients, enterprise founders, tech builders"
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              PINNED HASHTAGS (OPTIONAL):
            </label>
            <input
              type="text"
              value={pinnedHashtags}
              onChange={(e) => setPinnedHashtags(e.target.value)}
              placeholder="#3dweb #aiarchitecture #explorepage"
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#243144]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] text-[#8C9CB2] hover:text-white rounded-xl text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>Add Page & Start Growing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
