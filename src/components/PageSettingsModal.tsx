import React, { useState, useEffect } from 'react';
import { AccountProfile } from '../types';
import { Settings, Check, Trash2, BarChart2, Users, Heart } from 'lucide-react';

interface PageSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: AccountProfile;
  onUpdateAccount: (updatedAccount: AccountProfile) => void;
  onDeleteAccount?: (accountId: string) => void;
  canDelete?: boolean;
  onOpenPostReactions?: () => void;
}

export const PageSettingsModal: React.FC<PageSettingsModalProps> = ({
  isOpen,
  onClose,
  account,
  onUpdateAccount,
  onDeleteAccount,
  canDelete = false,
  onOpenPostReactions,
}) => {
  const [handle, setHandle] = useState(account.handle);
  const [name, setName] = useState(account.name);
  const [mode, setMode] = useState(account.mode);
  const [followers, setFollowers] = useState<number>(account.followers || 0);
  const [reactionsCount, setReactionsCount] = useState<number>(account.reactionsCount || 0);
  const [signatureVoice, setSignatureVoice] = useState(account.signatureVoice);
  const [signatureSignoff, setSignatureSignoff] = useState(account.signatureSignoff);
  const [targetAudience, setTargetAudience] = useState(account.targetAudience || '');
  const [pinnedHashtags, setPinnedHashtags] = useState(
    (account.pinnedHashtags || []).join(' ')
  );

  // Sync state whenever account changes
  useEffect(() => {
    setHandle(account.handle);
    setName(account.name);
    setMode(account.mode);
    setFollowers(account.followers || 0);
    setReactionsCount(account.reactionsCount || 0);
    setSignatureVoice(account.signatureVoice);
    setSignatureSignoff(account.signatureSignoff);
    setTargetAudience(account.targetAudience || '');
    setPinnedHashtags((account.pinnedHashtags || []).join(' '));
  }, [account, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedHandle = handle.trim().startsWith('@')
      ? handle.trim()
      : `@${handle.trim()}`;

    const tags = pinnedHashtags
      .split(/[\s,]+/)
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    const updated: AccountProfile = {
      ...account,
      handle: formattedHandle || account.handle,
      name: name.trim() || account.name,
      mode: mode.trim() || account.mode,
      followers: Number(followers) >= 0 ? Number(followers) : account.followers,
      reactionsCount: Number(reactionsCount) >= 0 ? Number(reactionsCount) : (account.reactionsCount || 0),
      signatureVoice: signatureVoice.trim() || account.signatureVoice,
      signatureSignoff: signatureSignoff.trim() || account.signatureSignoff,
      targetAudience: targetAudience.trim() || account.targetAudience,
      pinnedHashtags: tags,
    };

    onUpdateAccount(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#243144] pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#3B82F6]" />
              <span>Edit Page Settings: {account.handle}</span>
            </h3>
            <p className="text-xs text-[#8C9CB2] mt-0.5">
              Edit page ID, followers, reactions count, signature style & general voice.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C9CB2] hover:text-white text-xs font-mono p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Handle & Name */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
                INSTAGRAM ID / HANDLE:
              </label>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@myhandle"
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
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
                placeholder="Page Name"
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Followers & Post Reactions */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1.5 mb-1">
                <Users className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>FOLLOWERS COUNT:</span>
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
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1.5 mb-1">
                <Heart className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>POST REACTIONS COUNT:</span>
              </label>
              <input
                type="number"
                value={reactionsCount}
                onChange={(e) => setReactionsCount(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
                required
              />
            </div>
          </div>

          {/* Quick link to separate Post Reactions Tracker */}
          {onOpenPostReactions && (
            <div className="bg-[#0B0F17] p-2.5 rounded-xl border border-[#243144] flex items-center justify-between text-[11px]">
              <span className="text-[#8C9CB2]">
                Want to change specific likes numbers or views count?
              </span>
              <button
                type="button"
                onClick={onOpenPostReactions}
                className="text-[#3B82F6] hover:text-blue-400 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <BarChart2 className="w-3 h-3" />
                <span>Open Reactions & Views</span>
              </button>
            </div>
          )}

          {/* Core Idea / Vibe */}
          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              CORE IDEA / VIBE (WHAT THE PAGE IS ABOUT):
            </label>
            <input
              type="text"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              placeholder="e.g. Tech & AI / AEO Leverage (Networking)"
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          {/* Signature Voice / General Style */}
          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              SIGNATURE STYLE & GENERAL VOICE:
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

          {/* Locked Signature Signoff */}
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

          {/* Target Audience */}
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

          {/* Pinned Hashtags */}
          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              PINNED HASHTAGS (SPACE-SEPARATED):
            </label>
            <input
              type="text"
              value={pinnedHashtags}
              onChange={(e) => setPinnedHashtags(e.target.value)}
              placeholder="#3dweb #aeo2026 #superintelliget"
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
            />
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-3 border-t border-[#243144]">
            {canDelete && onDeleteAccount ? (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(`Delete page ${account.handle}?`)) {
                    onDeleteAccount(account.id);
                    onClose();
                  }
                }}
                className="px-3 py-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/40 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Page</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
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
                <Check className="w-3.5 h-3.5" />
                <span>Save Page Settings</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
