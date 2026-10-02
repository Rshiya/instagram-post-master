import React, { useState, useEffect } from 'react';
import { LoggedPostInsight } from '../types';
import { Heart, Eye, MessageSquare, Bookmark, Share2, BarChart2, Check, X } from 'lucide-react';

interface EditPostReactionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: LoggedPostInsight | null;
  onSave: (updatedPost: LoggedPostInsight) => void;
}

export const EditPostReactionsModal: React.FC<EditPostReactionsModalProps> = ({
  isOpen,
  onClose,
  post,
  onSave,
}) => {
  const [postTitle, setPostTitle] = useState('');
  const [likes, setLikes] = useState<number>(0);
  const [views, setViews] = useState<number>(0);
  const [comments, setComments] = useState<number>(0);
  const [saves, setSaves] = useState<number>(0);
  const [shares, setShares] = useState<number>(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (post) {
      setPostTitle(post.postTitle);
      setLikes(post.likes || 0);
      setViews(post.views || 0);
      setComments(post.comments || 0);
      setSaves(post.saves || 0);
      setShares(post.shares || 0);
      setNotes(post.notes || '');
    }
  }, [post, isOpen]);

  if (!isOpen || !post) return null;

  const totalReactions = Number(likes) + Number(comments) + Number(saves) + Number(shares);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: LoggedPostInsight = {
      ...post,
      postTitle: postTitle.trim() || post.postTitle,
      likes: Number(likes) >= 0 ? Number(likes) : 0,
      views: Number(views) >= 0 ? Number(views) : 0,
      comments: Number(comments) >= 0 ? Number(comments) : 0,
      saves: Number(saves) >= 0 ? Number(saves) : 0,
      shares: Number(shares) >= 0 ? Number(shares) : 0,
      reach: Math.floor(Math.max(Number(views) * 0.85, Number(likes))),
      notes: notes.trim(),
    };

    onSave(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#243144] pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#3B82F6]" />
              <span>Edit Post Reactions & Metrics</span>
            </h3>
            <p className="text-xs text-[#8C9CB2] mt-0.5 line-clamp-1">
              {post.postTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C9CB2] hover:text-white p-1 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Post Title */}
          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              POST TITLE / HOOK:
            </label>
            <input
              type="text"
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
              required
            />
          </div>

          {/* Likes & Views */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1.5 mb-1">
                <Heart className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>LIKES:</span>
              </label>
              <input
                type="number"
                value={likes}
                onChange={(e) => setLikes(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono font-bold text-sm"
                required
              />
            </div>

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
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono font-bold text-sm"
                required
              />
            </div>
          </div>

          {/* Comments, Saves, Shares */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1 mb-1">
                <MessageSquare className="w-3 h-3 text-[#3B82F6]" />
                <span>COMMENTS:</span>
              </label>
              <input
                type="number"
                value={comments}
                onChange={(e) => setComments(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1 mb-1">
                <Bookmark className="w-3 h-3 text-[#3B82F6]" />
                <span>SAVES:</span>
              </label>
              <input
                type="number"
                value={saves}
                onChange={(e) => setSaves(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-[#8C9CB2] flex items-center gap-1 mb-1">
                <Share2 className="w-3 h-3 text-[#3B82F6]" />
                <span>SHARES:</span>
              </label>
              <input
                type="number"
                value={shares}
                onChange={(e) => setShares(Number(e.target.value))}
                min={0}
                className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none font-mono"
                required
              />
            </div>
          </div>

          {/* Live Total Reactions Calculation */}
          <div className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] flex items-center justify-between font-mono">
            <span className="text-[#8C9CB2] text-[11px]">
              Calculated Total Reactions (Likes + Comments + Saves + Shares):
            </span>
            <span className="text-sm font-bold text-[#3B82F6]">
              {totalReactions.toLocaleString()}
            </span>
          </div>

          {/* Notes */}
          <div>
            <label className="text-[11px] font-mono text-[#8C9CB2] block mb-1">
              PERFORMANCE NOTES & INSIGHTS:
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. High save rate from carousel slide 3, 14 inbound client DMs..."
              className="w-full px-3 py-2 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-white focus:outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#243144]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] text-[#8C9CB2] hover:text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Post Reactions</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
