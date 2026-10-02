import React, { useState, useEffect } from 'react';
import { AccountProfile, LoggedPostInsight } from '../types';
import { BarChart3, Check, Heart, Eye, MessageSquare, Bookmark, Share2 } from 'lucide-react';

interface PostReactionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAccount: AccountProfile;
  onUpdateAccountReactions: (accountId: string, newTotalReactions: number, newFollowers?: number) => void;
  onSavePostInsight?: (insight: LoggedPostInsight) => void;
  recentInsight?: LoggedPostInsight;
}

export const PostReactionsModal: React.FC<PostReactionsModalProps> = ({
  isOpen,
  onClose,
  currentAccount,
  onUpdateAccountReactions,
  onSavePostInsight,
  recentInsight,
}) => {
  const [postTitle, setPostTitle] = useState(recentInsight?.postTitle || 'Latest 9s Motion Loop Reel');
  const [likes, setLikes] = useState<number>(recentInsight?.likes || 1420);
  const [views, setViews] = useState<number>(recentInsight?.views || 18500);
  const [comments, setComments] = useState<number>(recentInsight?.comments || 142);
  const [saves, setSaves] = useState<number>(recentInsight?.saves || 385);
  const [shares, setShares] = useState<number>(recentInsight?.shares || 210);
  const [notes, setNotes] = useState(recentInsight?.notes || 'High dwell time on first 1.5s hook, 28 inbound DMs.');

  useEffect(() => {
    if (recentInsight) {
      setPostTitle(recentInsight.postTitle);
      setLikes(recentInsight.likes);
      setViews(recentInsight.views);
      setComments(recentInsight.comments);
      setSaves(recentInsight.saves);
      setShares(recentInsight.shares);
      setNotes(recentInsight.notes || '');
    }
  }, [recentInsight]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // Total reactions = likes + comments + saves + shares
    const totalReactions = Number(likes) + Number(comments) + Number(saves) + Number(shares);

    onUpdateAccountReactions(currentAccount.id, totalReactions);

    if (onSavePostInsight) {
      const insight: LoggedPostInsight = {
        id: recentInsight?.id || `insight_${Date.now()}`,
        accountId: currentAccount.id,
        postTitle: postTitle.trim() || 'Untitled Post',
        postDate: new Date().toISOString().split('T')[0],
        views: Number(views) || 0,
        reach: Math.floor((Number(views) || 0) * 0.85),
        likes: Number(likes) || 0,
        comments: Number(comments) || 0,
        shares: Number(shares) || 0,
        saves: Number(saves) || 0,
        notes: notes.trim(),
      };
      onSavePostInsight(insight);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#243144] pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#3B82F6]" />
              <span>Post Performance & Reactions Tracker</span>
            </h3>
            <p className="text-xs text-[#8C9CB2]">
              Change the likes numbers, views count, comments, and saves for <strong className="text-white">{currentAccount.handle}</strong>.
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

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              POST TITLE / TOPIC:
            </label>
            <input
              type="text"
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
              placeholder="e.g. 3D WebGL vs Old Commodity Web Dev"
              required
            />
          </div>

          {/* Views & Likes */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1.5 mb-1">
                <Eye className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>VIEWS COUNT:</span>
              </label>
              <input
                type="number"
                value={views}
                onChange={(e) => setViews(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono text-sm font-bold"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1.5 mb-1">
                <Heart className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>LIKES NUMBERS:</span>
              </label>
              <input
                type="number"
                value={likes}
                onChange={(e) => setLikes(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono text-sm font-bold"
                required
              />
            </div>
          </div>

          {/* Comments, Saves, Shares */}
          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label className="text-[10px] font-mono text-[#8C9CB2] flex items-center gap-1 mb-1">
                <MessageSquare className="w-3 h-3 text-[#3B82F6]" />
                <span>COMMENTS:</span>
              </label>
              <input
                type="number"
                value={comments}
                onChange={(e) => setComments(Number(e.target.value))}
                min={0}
                className="w-full px-2.5 py-1.5 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-[#8C9CB2] flex items-center gap-1 mb-1">
                <Bookmark className="w-3 h-3 text-[#3B82F6]" />
                <span>SAVES:</span>
              </label>
              <input
                type="number"
                value={saves}
                onChange={(e) => setSaves(Number(e.target.value))}
                min={0}
                className="w-full px-2.5 py-1.5 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-[#8C9CB2] flex items-center gap-1 mb-1">
                <Share2 className="w-3 h-3 text-[#3B82F6]" />
                <span>SHARES:</span>
              </label>
              <input
                type="number"
                value={shares}
                onChange={(e) => setShares(Number(e.target.value))}
                min={0}
                className="w-full px-2.5 py-1.5 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              POST NOTES & RETENTION TAKEAWAY:
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
              placeholder="e.g. 1.2s hook stopped 82% of scrollers. High bookmark velocity."
            />
          </div>

          {/* Quick Summary */}
          <div className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] flex items-center justify-between text-xs font-mono">
            <span className="text-[#8C9CB2]">TOTAL REACTIONS:</span>
            <span className="text-white font-bold">
              {(Number(likes) + Number(comments) + Number(saves) + Number(shares)).toLocaleString()}
            </span>
          </div>

          {/* Footer */}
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
              <Check className="w-3.5 h-3.5" />
              <span>Save Post Numbers</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
