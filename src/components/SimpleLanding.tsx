import React, { useState } from 'react';
import { AccountProfile } from '../types';
import {
  Sparkles,
  ArrowRight,
  Plus,
  Flame,
  BarChart3,
  Edit2,
  Trash2,
  Users,
  CheckCircle2,
  Zap,
  TrendingUp,
  Layers,
  ChevronRight,
} from 'lucide-react';

interface SimpleLandingProps {
  accounts: AccountProfile[];
  currentAccount: AccountProfile | null;
  onSelectAccount: (account: AccountProfile) => void;
  onAddNewAccount: (newAcc: AccountProfile) => void;
  onUpdateAccount: (updatedAcc: AccountProfile) => void;
  onDeleteAccount: (accId: string) => void;
  onOpenAdminPanel: (tab?: 'accounts' | 'insights' | 'comparison') => void;
  onStartPostForAccount: (account: AccountProfile, topic?: string) => void;
  isLoading?: boolean;
}

export const SimpleLanding: React.FC<SimpleLandingProps> = ({
  accounts,
  currentAccount,
  onSelectAccount,
  onAddNewAccount,
  onUpdateAccount,
  onDeleteAccount,
  onOpenAdminPanel,
  onStartPostForAccount,
  isLoading = false,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAcc, setEditingAcc] = useState<AccountProfile | null>(null);

  // New Account Form State
  const [newHandle, setNewHandle] = useState('@');
  const [newName, setNewName] = useState('');
  const [newFollowers, setNewFollowers] = useState(1500);
  const [newMode, setNewMode] = useState('Sad & Lonely (Midnight Thoughts)');
  const [newTone, setNewTone] = useState('Philosophical, brooding, existential clarity with quiet intensity');
  const [newSignoff, setNewSignoff] = useState('— در تاریکی، صدای سکوت واضح‌تر است | In darkness, silence speaks loudest.');
  const [newColor, setNewColor] = useState('#38bdf8');

  // Fast Topic Input State for currently selected account
  const [customTopic, setCustomTopic] = useState('');

  // Sample quick topics per mode
  const getQuickTopics = (mode: string) => {
    const lower = mode.toLowerCase();
    if (lower.includes('sad') || lower.includes('lone') || lower.includes('dark')) {
      return [
        'چرا در شلوغ‌ترین جاها تنهاتریم؟ (احساس انزوا)',
        '3 AM thoughts: Why we stop reaching out',
        'سکوت سنگین‌تر از هر کلمه‌ای است',
      ];
    }
    if (lower.includes('fit') || lower.includes('hustle') || lower.includes('grit')) {
      return [
        '5 قانون نانوشته دیسیپلین فولادی',
        'Stop negotiating with your weakness',
        'درد امروز یا حسرت فردا؟',
      ];
    }
    if (lower.includes('happy') || lower.includes('color') || lower.includes('dopamine')) {
      return [
        'یک بهانه کوچک برای لبخند امروز',
        'How to reset your dopamine in 10 minutes',
        'اتفاق‌های قشنگ زمانی می‌افتن که رها کنی',
      ];
    }
    return [
      'هنر ساده‌سازی ذهن و محیط اطراف',
      'Quiet luxury of living with less',
      'سکوت ذهن در دنیای پرهیاهو',
    ];
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHandle.trim() || newHandle === '@') return;

    const acc: AccountProfile = {
      id: `acc_${Date.now()}`,
      handle: newHandle.startsWith('@') ? newHandle : `@${newHandle}`,
      name: newName || newHandle.replace('@', ''),
      mode: newMode,
      themeColor: newColor,
      followers: Number(newFollowers) || 0,
      postsCount: 0,
      streak: 1,
      signatureVoice: newTone,
      signatureSignoff: newSignoff,
      targetAudience: 'Instagram Explore Audience',
    };

    onAddNewAccount(acc);
    setShowAddForm(false);
    // Reset form
    setNewHandle('@');
    setNewName('');
    setNewFollowers(1000);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAcc) return;
    onUpdateAccount(editingAcc);
    setEditingAcc(null);
  };

  // If user has 0 accounts, show mandatory setup form as requested
  if (accounts.length === 0) {
    return (
      <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center px-4 py-8 z-10">
        <div className="w-full max-w-lg bg-neutral-900/90 border border-neutral-800 rounded-3xl p-8 shadow-2xl backdrop-blur-md space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500/20 via-neutral-900 to-sky-500/20 border border-neutral-700/80 flex items-center justify-center mx-auto text-rose-400">
            <Users className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-100 tracking-tight">
              Connect Your First Channel
            </h2>
            <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
              No accounts registered yet. Enter your Instagram handle, follower count, and signature style to launch your growth studio.
            </p>
          </div>

          <form onSubmit={handleAddSubmit} className="space-y-4 text-left">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">Instagram Handle / ID</label>
                <input
                  type="text"
                  value={newHandle}
                  onChange={(e) => setNewHandle(e.target.value)}
                  placeholder="@your_handle"
                  className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">Followers Count</label>
                <input
                  type="number"
                  value={newFollowers}
                  onChange={(e) => setNewFollowers(Number(e.target.value))}
                  placeholder="e.g. 5200"
                  className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">Account Display Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Midnight Solitude"
                className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">Channel Vibe & Niche</label>
              <select
                value={newMode}
                onChange={(e) => {
                  const val = e.target.value;
                  setNewMode(val);
                  if (val.includes('Sad')) {
                    setNewColor('#38bdf8');
                    setNewTone('Philosophical, brooding, existential clarity with quiet intensity');
                    setNewSignoff('— در تاریکی، صدای سکوت واضح‌تر است | In darkness, silence speaks loudest.');
                  } else if (val.includes('Fitness')) {
                    setNewColor('#ef4444');
                    setNewTone('Brutally honest, relentless, stoic warrior, no-nonsense discipline');
                    setNewSignoff('— درد موقتی است؛ پشیمانی ابدی است | Pain is temporary; regret lasts forever.');
                  } else if (val.includes('Happy')) {
                    setNewColor('#fbbf24');
                    setNewTone('Uplifting, high-dopamine, playful, emotionally warm, encouraging');
                    setNewSignoff('— لبخندت همان معجزه‌ای است که امروز نیاز داری | Your smile is today’s miracle.');
                  } else {
                    setNewColor('#10b981');
                    setNewTone('Serene, poised, mindful, architectural, whispering wisdom');
                    setNewSignoff('— در سکوت، همه چیز به سر جای خود بازمی‌گردد | In stillness, all finds alignment.');
                  }
                }}
                className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
              >
                <option value="Sad & Lonely (Midnight Thoughts)">Sad & Lonely (Midnight Thoughts)</option>
                <option value="Energetic Fitness & Hustle">Energetic Fitness & Hustle</option>
                <option value="Colorful & Happy (Positive Energy)">Colorful & Happy (Positive Energy)</option>
                <option value="Calm Aesthetic Minimalist">Calm Aesthetic Minimalist</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Permanent Signature Signoff (Bilingual)
              </label>
              <input
                type="text"
                value={newSignoff}
                onChange={(e) => setNewSignoff(e.target.value)}
                className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-neutral-950 font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Add Account & Enter Growth Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  const activeAcc = currentAccount || accounts[0];

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center px-4 py-8 z-10">
      {/* Central Content */}
      <div className="w-full max-w-5xl text-center space-y-8">
        {/* Primary Hero Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 text-xs font-mono text-neutral-400 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>4-CHANNEL INSTAGRAM EXPLORE ARCHITECTURE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-100 tracking-tight leading-tight">
            Which account do you want to <br className="hidden sm:inline" />
            grow now?
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Select a channel below to load its locked signature style, monitor follower streaks, and generate double-checked viral prompts.
          </p>
        </div>

        {/* Dedicated Accounts Grid (4 Accounts or Custom) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {accounts.map((acc) => {
            const isSelected = activeAcc?.id === acc.id;

            return (
              <div
                key={acc.id}
                onClick={() => onSelectAccount(acc)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden backdrop-blur-md ${
                  isSelected
                    ? 'bg-neutral-900/95 border-rose-500/70 shadow-2xl ring-2 ring-rose-500/30'
                    : 'bg-neutral-950/70 hover:bg-neutral-900/80 border-neutral-800 hover:border-neutral-700'
                }`}
              >
                {/* Accent top color strip */}
                <div
                  className="absolute top-0 right-0 left-0 h-1.5 transition-opacity"
                  style={{ backgroundColor: acc.themeColor }}
                />

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full inline-block shrink-0 shadow-sm"
                        style={{ backgroundColor: acc.themeColor }}
                      />
                      <span className="text-[10px] font-mono text-neutral-400 truncate max-w-[90px]">
                        {acc.mode.split('(')[0].trim()}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-950/60 px-2 py-0.5 rounded border border-amber-900/50">
                        {acc.streak}d streak 🔥
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingAcc({ ...acc });
                        }}
                        title="Edit Name & Followers"
                        className="p-1 rounded-md text-neutral-500 hover:text-neutral-200 hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-neutral-100 group-hover:text-rose-400 transition-colors truncate">
                      {acc.handle}
                    </h3>
                    <p className="text-[11px] text-neutral-400 truncate mt-0.5">{acc.name}</p>
                  </div>

                  {/* Followers & Posts stats with direct edit indicator */}
                  <div className="pt-2 border-t border-neutral-850/80 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-neutral-500 font-mono block">FOLLOWERS</span>
                      <span className="font-mono font-bold text-neutral-200">
                        {acc.followers.toLocaleString()}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-neutral-500 font-mono block">POSTS LOGGED</span>
                      <span className="font-mono font-bold text-neutral-200">{acc.postsCount}</span>
                    </div>
                  </div>

                  {/* Signature tone preview */}
                  <div className="bg-neutral-950/60 p-2 rounded-lg border border-neutral-850 text-[11px] text-neutral-400 line-clamp-2 italic leading-relaxed">
                    "{acc.signatureVoice}"
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-4 mt-3 border-t border-neutral-850/60">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectAccount(acc);
                      onStartPostForAccount(acc);
                    }}
                    className={`w-full py-2.5 font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 text-neutral-950 hover:brightness-110'
                        : 'bg-neutral-800 hover:bg-neutral-750 text-neutral-200 border border-neutral-700'
                    }`}
                  >
                    <span>Grow {acc.handle.replace('@', '')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Account Topic Input & Quick-Start Launcher */}
        {activeAcc && (
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl text-left space-y-4 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: activeAcc.themeColor }}
                />
                <span className="text-xs font-mono text-neutral-400">
                  ACTIVE CHANNEL: <strong className="text-neutral-100">{activeAcc.handle}</strong>
                </span>
                <span className="text-[11px] text-neutral-500 font-mono">({activeAcc.followers.toLocaleString()} followers)</span>
              </div>

              <div className="text-xs text-neutral-400 font-mono flex items-center gap-1">
                <span>LOCKED SIGNATURE:</span>
                <span className="text-rose-400 truncate max-w-[200px]">{activeAcc.signatureVoice.slice(0, 30)}...</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-neutral-200">
                What topic or feeling do you want to create for {activeAcc.handle} today?
              </label>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder={`e.g. ${getQuickTopics(activeAcc.mode)[0]}`}
                  className="flex-1 px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs sm:text-sm text-neutral-100 focus:outline-none focus:border-rose-500 shadow-inner"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      onStartPostForAccount(activeAcc, customTopic.trim() || undefined);
                    }
                  }}
                />

                <button
                  type="button"
                  onClick={() => onStartPostForAccount(activeAcc, customTopic.trim() || undefined)}
                  disabled={isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-neutral-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 disabled:opacity-50"
                >
                  {isLoading ? (
                    <span>Scouting Explore...</span>
                  ) : (
                    <>
                      <span>Scout Trends & Launch</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Topic Chips for the selected account */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-mono text-neutral-500">
                1-CLICK TOPIC INSPIRATION FOR THIS SIGNATURE:
              </span>
              <div className="flex flex-wrap gap-2">
                {getQuickTopics(activeAcc.mode).map((topic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCustomTopic(topic);
                      onStartPostForAccount(activeAcc, topic);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 text-xs text-neutral-300 hover:text-neutral-100 transition-colors cursor-pointer text-left font-mono"
                  >
                    "{topic}"
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Global Hub Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onOpenAdminPanel('insights')}
            className="px-5 py-2.5 text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 text-neutral-200 rounded-xl border border-neutral-700 flex items-center gap-2 transition-colors cursor-pointer shadow-lg group"
          >
            <BarChart3 className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>Admin Hub & Screenshot Insights OCR</span>
          </button>

          <button
            onClick={() => onOpenAdminPanel('comparison')}
            className="px-5 py-2.5 text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 text-neutral-200 rounded-xl border border-neutral-700 flex items-center gap-2 transition-colors cursor-pointer shadow-lg group"
          >
            <TrendingUp className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>Compare Account Performance</span>
          </button>

          <button
            onClick={() => setShowAddForm(true)}
            className="px-5 py-2.5 text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 text-neutral-200 rounded-xl border border-neutral-700 flex items-center gap-2 transition-colors cursor-pointer shadow-lg group"
          >
            <Plus className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
            <span>Add New Channel</span>
          </button>
        </div>
      </div>

      {/* Edit Account Modal */}
      {editingAcc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={handleEditSubmit}
            className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-7 space-y-4 shadow-2xl text-left"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h4 className="text-sm font-bold text-neutral-100">Edit Channel Settings</h4>
                <p className="text-xs text-neutral-400">Update account handle, follower count, and permanent signature style</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingAcc(null)}
                className="text-neutral-500 hover:text-neutral-300 cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">Instagram Handle</label>
                <input
                  type="text"
                  value={editingAcc.handle}
                  onChange={(e) => setEditingAcc({ ...editingAcc, handle: e.target.value })}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono focus:outline-none focus:border-rose-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">Followers Count</label>
                <input
                  type="number"
                  value={editingAcc.followers}
                  onChange={(e) => setEditingAcc({ ...editingAcc, followers: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono focus:outline-none focus:border-rose-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">Account Display Name</label>
              <input
                type="text"
                value={editingAcc.name}
                onChange={(e) => setEditingAcc({ ...editingAcc, name: e.target.value })}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">Channel Vibe / Mode</label>
              <input
                type="text"
                value={editingAcc.mode}
                onChange={(e) => setEditingAcc({ ...editingAcc, mode: e.target.value })}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Permanent Signature Voice
              </label>
              <input
                type="text"
                value={editingAcc.signatureVoice}
                onChange={(e) => setEditingAcc({ ...editingAcc, signatureVoice: e.target.value })}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Signature Signoff Phrase (Bilingual)
              </label>
              <input
                type="text"
                value={editingAcc.signatureSignoff}
                onChange={(e) => setEditingAcc({ ...editingAcc, signatureSignoff: e.target.value })}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 font-mono focus:outline-none focus:border-rose-500"
                required
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-800">
              {accounts.length > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (confirm(`Are you sure you want to delete ${editingAcc.handle}?`)) {
                      onDeleteAccount(editingAcc.id);
                      setEditingAcc(null);
                    }
                  }}
                  className="px-3 py-2 text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Channel</span>
                </button>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingAcc(null)}
                  className="px-4 py-2 text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-neutral-950 rounded-xl cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Add New Account Modal */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={handleAddSubmit}
            className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-7 space-y-4 shadow-2xl text-left"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h4 className="text-sm font-bold text-neutral-100">Add New Instagram Account</h4>
                <p className="text-xs text-neutral-400">Configure ID, followers, and permanent signature</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="text-neutral-500 hover:text-neutral-300 cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">Handle / ID</label>
                <input
                  type="text"
                  value={newHandle}
                  onChange={(e) => setNewHandle(e.target.value)}
                  placeholder="@handle"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">Followers Count</label>
                <input
                  type="number"
                  value={newFollowers}
                  onChange={(e) => setNewFollowers(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">Account Display Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Midnight Solitude"
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">Channel Vibe & Niche</label>
              <select
                value={newMode}
                onChange={(e) => {
                  const val = e.target.value;
                  setNewMode(val);
                  if (val.includes('Sad')) {
                    setNewColor('#38bdf8');
                    setNewTone('Philosophical, brooding, existential clarity with quiet intensity');
                    setNewSignoff('— در تاریکی، صدای سکوت واضح‌تر است | In darkness, silence speaks loudest.');
                  } else if (val.includes('Fitness')) {
                    setNewColor('#ef4444');
                    setNewTone('Brutally honest, relentless, stoic warrior, no-nonsense discipline');
                    setNewSignoff('— درد موقتی است؛ پشیمانی ابدی است | Pain is temporary; regret lasts forever.');
                  } else if (val.includes('Happy')) {
                    setNewColor('#fbbf24');
                    setNewTone('Uplifting, high-dopamine, playful, emotionally warm, encouraging');
                    setNewSignoff('— لبخندت همان معجزه‌ای است که امروز نیاز داری | Your smile is today’s miracle.');
                  } else {
                    setNewColor('#10b981');
                    setNewTone('Serene, poised, mindful, architectural, whispering wisdom');
                    setNewSignoff('— در سکوت، همه چیز به سر جای خود بازمی‌گردد | In stillness, all finds alignment.');
                  }
                }}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
              >
                <option value="Sad & Lonely (Midnight Thoughts)">Sad & Lonely (Midnight Thoughts)</option>
                <option value="Energetic Fitness & Hustle">Energetic Fitness & Hustle</option>
                <option value="Colorful & Happy (Positive Energy)">Colorful & Happy (Positive Energy)</option>
                <option value="Calm Aesthetic Minimalist">Calm Aesthetic Minimalist</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Permanent Signature Voice
              </label>
              <input
                type="text"
                value={newTone}
                onChange={(e) => setNewTone(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Permanent Signature Signoff (Bilingual)
              </label>
              <input
                type="text"
                value={newSignoff}
                onChange={(e) => setNewSignoff(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                required
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-neutral-800">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-neutral-950 rounded-xl cursor-pointer"
              >
                Create Channel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
