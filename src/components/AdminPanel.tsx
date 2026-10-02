import React, { useState } from 'react';
import { AccountProfile, LoggedPostInsight, InsightExtractionResult } from '../types';
import { extractPostInsights } from '../services/api';
import {
  Upload,
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  Sparkles,
  BarChart3,
  TrendingUp,
  Image as ImageIcon,
  Check,
  Eye,
  Heart,
  MessageCircle,
  Bookmark,
  Send,
  Users,
  Shield,
  Layers,
  FileText,
  RefreshCw,
  Trophy,
} from 'lucide-react';

interface AdminPanelProps {
  accounts: AccountProfile[];
  onUpdateAccounts: (accounts: AccountProfile[]) => void;
  loggedPosts: LoggedPostInsight[];
  onUpdateLoggedPosts: (posts: LoggedPostInsight[]) => void;
  activeAccountId: string;
  onSelectAccount: (account: AccountProfile) => void;
  onResetToTailoredAccounts?: () => void;
  initialTab?: 'accounts' | 'insights' | 'comparison';
  onBack?: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  accounts,
  onUpdateAccounts,
  loggedPosts,
  onUpdateLoggedPosts,
  activeAccountId,
  onSelectAccount,
  onResetToTailoredAccounts,
  initialTab = 'insights',
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'accounts' | 'insights' | 'comparison'>(initialTab);
  const [selectedAccForInsight, setSelectedAccForInsight] = useState<string>(
    activeAccountId || accounts[0]?.id || ''
  );

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Screenshot Upload State
  const [screenshotPreviews, setScreenshotPreviews] = useState<string[]>([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);

  // Editable Post Insight Form State
  const [insightForm, setInsightForm] = useState({
    postTitle: '',
    postDate: new Date().toISOString().split('T')[0],
    views: 0,
    reach: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    saves: 0,
    watchTimeSeconds: 8.5,
    retentionRate: 70,
    notes: '',
  });

  // Account Edit Modal State
  const [editingAccount, setEditingAccount] = useState<AccountProfile | null>(null);
  const [isAddingNewAccount, setIsAddingNewAccount] = useState(false);
  const [newAccountForm, setNewAccountForm] = useState({
    handle: '@',
    name: '',
    mode: 'Tech Craftsman & AI / AEO Leverage (Electrician x Networking)',
    themeColor: '#00f2fe',
    followers: 1000,
    signatureVoice:
      'High-agency craftsman engineer; physical luxury electrician & telecom precision meets AI, SEO, AEO & 3D leverage',
    signatureSignoff:
      '— From luxury conduits to high-converting AI code; we build the future. DM "AUDIT" for web architecture.',
    targetAudience: 'Tech craftsmen, founders, businesses looking for AI, SEO and modern web architecture',
  });

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Handle Screenshot Upload (Single or Multiple)
  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList = Array.from(files);
    const newPreviews: string[] = [];

    fileList.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          newPreviews.push(reader.result);
          if (newPreviews.length === fileList.length) {
            setScreenshotPreviews((prev) => [...prev, ...newPreviews]);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Run Gemini Multimodal Vision Extraction
  const handleExtractFromScreenshots = async () => {
    if (screenshotPreviews.length === 0) return;
    setIsExtracting(true);
    setExtractError(null);

    try {
      const targetAcc = accounts.find((a) => a.id === selectedAccForInsight);
      const imagesPayload = screenshotPreviews.map((base64) => ({
        mimeType: 'image/jpeg',
        data: base64,
      }));

      const result: InsightExtractionResult = await extractPostInsights(
        imagesPayload,
        targetAcc?.handle || '@selected'
      );

      setInsightForm({
        postTitle: result.postTitle || 'Instagram Reel Insight',
        postDate: new Date().toISOString().split('T')[0],
        views: result.views || 0,
        reach: result.reach || 0,
        likes: result.likes || 0,
        comments: result.comments || 0,
        shares: result.shares || 0,
        saves: result.saves || 0,
        watchTimeSeconds: result.watchTimeSeconds || 8.5,
        retentionRate: result.retentionRate || 70,
        notes: result.notes || '',
      });
    } catch (err: any) {
      console.error('Vision extraction error:', err);
      setExtractError('Could not auto-extract from image. You can enter metrics manually below.');
    } finally {
      setIsExtracting(false);
    }
  };

  // Save Logged Post Insight to Ledger & Update Account
  const handleSaveInsight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAccForInsight) return;

    const newPost: LoggedPostInsight = {
      id: `insight_${Date.now()}`,
      accountId: selectedAccForInsight,
      postTitle: insightForm.postTitle || 'Untitled Post',
      postDate: insightForm.postDate,
      views: Number(insightForm.views) || 0,
      reach: Number(insightForm.reach) || 0,
      likes: Number(insightForm.likes) || 0,
      comments: Number(insightForm.comments) || 0,
      shares: Number(insightForm.shares) || 0,
      saves: Number(insightForm.saves) || 0,
      watchTimeSeconds: Number(insightForm.watchTimeSeconds) || 0,
      retentionRate: Number(insightForm.retentionRate) || 0,
      notes: insightForm.notes,
      screenshotPreviews: [...screenshotPreviews],
    };

    onUpdateLoggedPosts([newPost, ...loggedPosts]);

    // Update account metrics: increment postsCount and update followers estimate
    onUpdateAccounts(
      accounts.map((acc) => {
        if (acc.id === selectedAccForInsight) {
          return {
            ...acc,
            postsCount: acc.postsCount + 1,
            streak: acc.streak + 1,
          };
        }
        return acc;
      })
    );

    // Reset Form
    setScreenshotPreviews([]);
    setInsightForm({
      postTitle: '',
      postDate: new Date().toISOString().split('T')[0],
      views: 0,
      reach: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      saves: 0,
      watchTimeSeconds: 8.5,
      retentionRate: 70,
      notes: '',
    });
  };

  // Delete Logged Post
  const handleDeletePost = (postId: string) => {
    onUpdateLoggedPosts(loggedPosts.filter((p) => p.id !== postId));
  };

  // Save Account Edit
  const handleSaveAccountEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAccount) return;

    onUpdateAccounts(
      accounts.map((acc) => (acc.id === editingAccount.id ? editingAccount : acc))
    );
    setEditingAccount(null);
  };

  // Add New Account
  const handleAddNewAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const newAcc: AccountProfile = {
      id: `acc_${Date.now()}`,
      handle: newAccountForm.handle.startsWith('@') ? newAccountForm.handle : `@${newAccountForm.handle}`,
      name: newAccountForm.name || newAccountForm.handle.replace('@', ''),
      mode: newAccountForm.mode,
      themeColor: newAccountForm.themeColor,
      followers: Number(newAccountForm.followers) || 0,
      postsCount: 0,
      streak: 1,
      signatureVoice: newAccountForm.signatureVoice,
      signatureSignoff: newAccountForm.signatureSignoff,
      targetAudience: newAccountForm.targetAudience,
    };

    onUpdateAccounts([...accounts, newAcc]);
    setIsAddingNewAccount(false);
  };

  // Delete Account
  const handleDeleteAccount = (accId: string) => {
    if (accounts.length <= 1) {
      alert('You must keep at least 1 account.');
      return;
    }
    onUpdateAccounts(accounts.filter((a) => a.id !== accId));
    onUpdateLoggedPosts(loggedPosts.filter((p) => p.accountId !== accId));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 z-10 relative">
      {/* Back button */}
      {onBack && (
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>← Back to Post Creation Studio</span>
          </button>
          <div className="text-xs font-mono text-neutral-500">
            <span>CHANNELS REGISTERED: {accounts.length}</span>
          </div>
        </div>
      )}

      {/* Top Header */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-rose-400 font-semibold">ADMIN_STUDIO_v3</span>
              <span aria-hidden="true">·</span>
              <span>Account Hub & Multimodal Screenshot OCR</span>
            </div>
            <h2 className="text-2xl font-bold text-neutral-100 tracking-tight">
              Instagram Accounts & Post Insights Admin Hub
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              Upload multiple screenshots of your Instagram post insights. Gemini automatically extracts views, reach, likes, saves, and comments. Compare performance across your channels and refine each account's signature.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-neutral-950 p-1 rounded-xl border border-neutral-800 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('insights')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                activeTab === 'insights'
                  ? 'bg-neutral-800 text-neutral-100 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Log Post Insights
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                activeTab === 'comparison'
                  ? 'bg-neutral-800 text-neutral-100 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Account Comparison
            </button>
            <button
              onClick={() => setActiveTab('accounts')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                activeTab === 'accounts'
                  ? 'bg-neutral-800 text-neutral-100 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Manage Accounts ({accounts.length})
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: Screenshot Insights Logger (Vision OCR) */}
      {activeTab === 'insights' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Screenshot Uploader & AI Extractor */}
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Upload className="w-4 h-4 text-sky-400" />
                    <h3 className="text-sm font-bold text-neutral-200">
                      1. Upload Instagram Insight Screenshots
                    </h3>
                  </div>
                  <span className="text-[10px] text-neutral-500 font-mono">MULTIPLE IMAGES SUPPORTED</span>
                </div>

                {/* Target Account Selector */}
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Which account is this post from?
                  </label>
                  <select
                    value={selectedAccForInsight}
                    onChange={(e) => setSelectedAccForInsight(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-sky-500"
                  >
                    {accounts.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.handle} — {acc.name} ({acc.followers.toLocaleString()} followers)
                      </option>
                    ))}
                  </select>
                </div>

                {/* File Dropzone */}
                <label className="border-2 border-dashed border-neutral-800 hover:border-neutral-700 bg-neutral-950/60 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors space-y-2">
                  <ImageIcon className="w-8 h-8 text-neutral-600" />
                  <div className="text-center space-y-1">
                    <span className="text-xs font-semibold text-neutral-300">
                      Click to upload screenshot(s) or drag & drop
                    </span>
                    <p className="text-[11px] text-neutral-500">
                      PNG, JPG of Instagram Post Insights, Reel Overview, or Audience Metrics
                    </p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleScreenshotChange}
                    className="hidden"
                  />
                </label>

                {/* Preview of Uploaded Screenshots */}
                {screenshotPreviews.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-neutral-400">
                      <span>{screenshotPreviews.length} screenshot(s) ready:</span>
                      <button
                        onClick={() => setScreenshotPreviews([])}
                        className="text-rose-400 hover:text-rose-300 cursor-pointer"
                      >
                        Clear All
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {screenshotPreviews.map((src, idx) => (
                        <div key={idx} className="relative aspect-[9/16] rounded-lg overflow-hidden border border-neutral-800 bg-neutral-950">
                          <img src={src} alt="screenshot" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>

                    {/* AI OCR Button */}
                    <button
                      onClick={handleExtractFromScreenshots}
                      disabled={isExtracting}
                      className="w-full py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-neutral-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isExtracting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Gemini Vision Parsing Screenshots...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Extract Data with Gemini Vision AI</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {extractError && (
                  <div className="text-xs text-amber-400 p-2.5 bg-amber-950/40 rounded-lg border border-amber-900/60">
                    {extractError}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Manual / Auto-Filled Post Metrics Form */}
            <div className="lg:col-span-6 space-y-5">
              <form onSubmit={handleSaveInsight} className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-bold text-neutral-200">
                      2. Review, Edit & Log Post Metrics
                    </h3>
                  </div>
                  <span className="text-[10px] text-neutral-500 font-mono">EDITABLE BY HAND</span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Post Title / Hook
                  </label>
                  <input
                    type="text"
                    value={insightForm.postTitle}
                    onChange={(e) => setInsightForm({ ...insightForm, postTitle: e.target.value })}
                    placeholder="e.g. Why deep thinkers end up the loneliest..."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-neutral-400 mb-1">
                      Views / Plays
                    </label>
                    <input
                      type="number"
                      value={insightForm.views}
                      onChange={(e) => setInsightForm({ ...insightForm, views: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-neutral-400 mb-1">
                      Accounts Reached
                    </label>
                    <input
                      type="number"
                      value={insightForm.reach}
                      onChange={(e) => setInsightForm({ ...insightForm, reach: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>

                {/* 4 Core Reactions Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-850">
                    <span className="text-[10px] text-neutral-500 font-mono block mb-1">LIKES</span>
                    <input
                      type="number"
                      value={insightForm.likes}
                      onChange={(e) => setInsightForm({ ...insightForm, likes: Number(e.target.value) })}
                      className="w-full bg-transparent text-xs text-rose-400 font-mono font-bold focus:outline-none"
                    />
                  </div>

                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-850">
                    <span className="text-[10px] text-neutral-500 font-mono block mb-1">COMMENTS</span>
                    <input
                      type="number"
                      value={insightForm.comments}
                      onChange={(e) => setInsightForm({ ...insightForm, comments: Number(e.target.value) })}
                      className="w-full bg-transparent text-xs text-amber-400 font-mono font-bold focus:outline-none"
                    />
                  </div>

                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-850">
                    <span className="text-[10px] text-neutral-500 font-mono block mb-1">SHARES</span>
                    <input
                      type="number"
                      value={insightForm.shares}
                      onChange={(e) => setInsightForm({ ...insightForm, shares: Number(e.target.value) })}
                      className="w-full bg-transparent text-xs text-sky-400 font-mono font-bold focus:outline-none"
                    />
                  </div>

                  <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-850">
                    <span className="text-[10px] text-neutral-500 font-mono block mb-1">SAVES (KEY)</span>
                    <input
                      type="number"
                      value={insightForm.saves}
                      onChange={(e) => setInsightForm({ ...insightForm, saves: Number(e.target.value) })}
                      className="w-full bg-transparent text-xs text-emerald-400 font-mono font-bold focus:outline-none"
                    />
                  </div>
                </div>

                {/* Performance Notes */}
                <div>
                  <label className="block text-[11px] font-medium text-neutral-400 mb-1">
                    AI Insight / Takeaways
                  </label>
                  <textarea
                    rows={2}
                    value={insightForm.notes}
                    onChange={(e) => setInsightForm({ ...insightForm, notes: e.target.value })}
                    placeholder="e.g. High save-rate triggered Explore recommendation within 2 hours..."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-300 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-neutral-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Post to Channel History</span>
                </button>
              </form>
            </div>
          </div>

          {/* Logged Posts Ledger */}
          <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-neutral-200">
                Logged Post Performance Ledger ({loggedPosts.length} posts)
              </h3>
              <span className="text-xs text-neutral-500 font-mono">CROSS-CHANNEL AUDIT</span>
            </div>

            {loggedPosts.length === 0 ? (
              <div className="py-8 text-center text-xs text-neutral-500">
                No post insights logged yet. Upload an Instagram insight screenshot above to begin tracking.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-neutral-850 text-neutral-500 font-mono">
                      <th className="py-2.5 pr-4">CHANNEL</th>
                      <th className="py-2.5 px-3">POST HOOK</th>
                      <th className="py-2.5 px-3">VIEWS</th>
                      <th className="py-2.5 px-3">LIKES</th>
                      <th className="py-2.5 px-3">COMMENTS</th>
                      <th className="py-2.5 px-3">SHARES</th>
                      <th className="py-2.5 px-3">SAVES</th>
                      <th className="py-2.5 px-3">SAVE-RATE</th>
                      <th className="py-2.5 pl-3 text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-850/60 font-mono">
                    {loggedPosts.map((post) => {
                      const acc = accounts.find((a) => a.id === post.accountId);
                      const saveRate = post.views > 0 ? ((post.saves / post.views) * 100).toFixed(1) : '0.0';

                      return (
                        <tr key={post.id} className="hover:bg-neutral-900/50">
                          <td className="py-3 pr-4 font-sans font-medium text-neutral-200 flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full inline-block"
                              style={{ backgroundColor: acc?.themeColor || '#888' }}
                            />
                            <span>{acc?.handle || '@unknown'}</span>
                          </td>
                          <td className="py-3 px-3 max-w-xs truncate font-sans text-neutral-300">
                            {post.postTitle}
                          </td>
                          <td className="py-3 px-3 text-neutral-100">{post.views.toLocaleString()}</td>
                          <td className="py-3 px-3 text-rose-400">{post.likes.toLocaleString()}</td>
                          <td className="py-3 px-3 text-amber-400">{post.comments.toLocaleString()}</td>
                          <td className="py-3 px-3 text-sky-400">{post.shares.toLocaleString()}</td>
                          <td className="py-3 px-3 text-emerald-400 font-bold">{post.saves.toLocaleString()}</td>
                          <td className="py-3 px-3 text-purple-400 font-bold">{saveRate}%</td>
                          <td className="py-3 pl-3 text-right">
                            <button
                              onClick={() => handleDeletePost(post.id)}
                              className="text-neutral-500 hover:text-rose-400 cursor-pointer p-1"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Cross-Account Performance Comparison */}
      {activeTab === 'comparison' && (
        <div className="space-y-6">
          <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-neutral-100">
                    Channel Performance Comparison Matrix
                  </h3>
                </div>
                <p className="text-xs text-neutral-400 mt-1">
                  Compare how each vibe performs on the Explore algorithm. Identify which account drives the highest saves and shares.
                </p>
              </div>
            </div>

            {/* Comparison Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {accounts.map((acc) => {
                const accPosts = loggedPosts.filter((p) => p.accountId === acc.id);
                const totalViews = accPosts.reduce((sum, p) => sum + p.views, 0);
                const totalLikes = accPosts.reduce((sum, p) => sum + p.likes, 0);
                const totalSaves = accPosts.reduce((sum, p) => sum + p.saves, 0);
                const totalShares = accPosts.reduce((sum, p) => sum + p.shares, 0);
                const avgSaveRate =
                  totalViews > 0 ? ((totalSaves / totalViews) * 100).toFixed(1) : '0.0';

                return (
                  <div
                    key={acc.id}
                    className="bg-neutral-950 p-5 rounded-2xl border border-neutral-800 space-y-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="w-3 h-3 rounded-full inline-block"
                          style={{ backgroundColor: acc.themeColor }}
                        />
                        <span className="text-[10px] font-mono text-neutral-500 uppercase">
                          {acc.mode.split(' ')[0]}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-neutral-100">{acc.handle}</h4>
                      <p className="text-[11px] text-neutral-400 truncate mt-0.5">{acc.name}</p>

                      <div className="space-y-2 pt-3 mt-3 border-t border-neutral-850 text-xs">
                        <div className="flex justify-between">
                          <span className="text-neutral-500 font-mono text-[11px]">FOLLOWERS:</span>
                          <span className="font-bold font-mono text-neutral-200">
                            {acc.followers.toLocaleString()}
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-500 font-mono text-[11px]">LOGGED POSTS:</span>
                          <span className="font-bold font-mono text-neutral-200">{accPosts.length}</span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-500 font-mono text-[11px]">TOTAL VIEWS:</span>
                          <span className="font-bold font-mono text-neutral-100">
                            {totalViews.toLocaleString()}
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-500 font-mono text-[11px]">AVG SAVE-RATE:</span>
                          <span className="font-bold font-mono text-emerald-400">{avgSaveRate}%</span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-neutral-500 font-mono text-[11px]">TOTAL SAVES:</span>
                          <span className="font-bold font-mono text-purple-400">
                            {totalSaves.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectAccount(acc)}
                      className="w-full py-1.5 text-xs bg-neutral-900 hover:bg-neutral-850 text-neutral-300 rounded-lg border border-neutral-800 transition-colors cursor-pointer"
                    >
                      Create for this Account ➔
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Account Profiles Management (Edit, Add, Remove) */}
      {activeTab === 'accounts' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-sm font-bold text-neutral-100">
                Manage Instagram Channels ({accounts.length} Active)
              </h3>
              <p className="text-xs text-neutral-400">Edit handles, follower counts, and locked signature styles</p>
            </div>
            <div className="flex items-center gap-2">
              {onResetToTailoredAccounts && (
                <button
                  type="button"
                  onClick={() => {
                    if (
                      confirm(
                        'Reset your studio to the 4 studied channels (@superintelliget, @pixeljammer, Choose Happiness, Dance & Jokes)?'
                      )
                    ) {
                      onResetToTailoredAccounts();
                    }
                  }}
                  className="px-3.5 py-1.5 text-xs font-semibold bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 rounded-xl border border-cyan-800/80 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Restore or synchronize the 4 studied channels"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Sync 4 Studied Channels</span>
                </button>
              )}
              <button
                onClick={() => setIsAddingNewAccount(true)}
                className="px-3.5 py-1.5 text-xs font-bold bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-xl border border-neutral-700 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-rose-400" />
                <span>Add New Account</span>
              </button>
            </div>
          </div>

          {/* Accounts List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accounts.map((acc) => (
              <div
                key={acc.id}
                className="bg-neutral-900/60 p-5 rounded-2xl border border-neutral-800 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: acc.themeColor }}
                    />
                    <div>
                      <h4 className="text-sm font-bold text-neutral-100">{acc.handle}</h4>
                      <p className="text-xs text-neutral-400">{acc.name} · {acc.mode}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditingAccount(acc)}
                      className="p-1.5 text-neutral-400 hover:text-neutral-200 cursor-pointer rounded hover:bg-neutral-800"
                      title="Edit Account"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteAccount(acc.id)}
                      className="p-1.5 text-neutral-400 hover:text-rose-400 cursor-pointer rounded hover:bg-neutral-800"
                      title="Delete Account"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Channel-Specific Specialty Badges */}
                {acc.handle.toLowerCase().includes('superintel') && (
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800/60">
                      ⚡ Electrician x Telecom Work
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800/60">
                      🏢 Lux Building Timelapses · AI/SEO/AEO Tips
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                      💼 Freelance Website & AI Clients
                    </span>
                  </div>
                )}

                {acc.handle.toLowerCase().includes('pixel') && (
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/60">
                      🔮 Houdini Procedural Physics
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/60">
                      🌌 Cosmic Universe Explore Loop
                    </span>
                  </div>
                )}

                {(acc.handle.toLowerCase().includes('happy') ||
                  acc.mode.toLowerCase().includes('healing') ||
                  acc.handle.toLowerCase().includes('diary')) && (
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                      🌿 Digital Healing Diary
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                      ✨ Choose Happiness & Self-Growth
                    </span>
                  </div>
                )}

                {(acc.handle.toLowerCase().includes('dance') ||
                  acc.mode.toLowerCase().includes('dance') ||
                  acc.handle.toLowerCase().includes('joke') ||
                  acc.handle.toLowerCase().includes('fun')) && (
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800/60">
                      💃 Viral Dance Trends
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800/60">
                      😂 Relatable Work Comedy & Trending Music
                    </span>
                  </div>
                )}

                <div className="space-y-1.5 text-xs text-neutral-300">
                  <div>
                    <span className="text-neutral-500 font-mono text-[11px] block">FOLLOWERS:</span>
                    <span className="font-mono font-bold text-neutral-100">
                      {acc.followers.toLocaleString()}
                    </span>
                  </div>

                  <div>
                    <span className="text-neutral-500 font-mono text-[11px] block">SIGNATURE VOICE:</span>
                    <p className="text-neutral-300 italic">{acc.signatureVoice}</p>
                  </div>

                  <div>
                    <span className="text-neutral-500 font-mono text-[11px] block">SIGNATURE SIGNOFF MARK:</span>
                    <p className="text-rose-400 font-mono font-medium">
                      {acc.signatureSignoff}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Account Modal */}
          {isAddingNewAccount && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <form
                onSubmit={handleAddNewAccount}
                className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <h4 className="text-sm font-bold text-neutral-100">Add New Instagram Account</h4>
                  <button
                    type="button"
                    onClick={() => setIsAddingNewAccount(false)}
                    className="text-neutral-500 hover:text-neutral-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Handle</label>
                    <input
                      type="text"
                      value={newAccountForm.handle}
                      onChange={(e) => setNewAccountForm({ ...newAccountForm, handle: e.target.value })}
                      placeholder="@my_channel"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Account Name</label>
                    <input
                      type="text"
                      value={newAccountForm.name}
                      onChange={(e) => setNewAccountForm({ ...newAccountForm, name: e.target.value })}
                      placeholder="e.g. Midnight Void"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Followers Count</label>
                    <input
                      type="number"
                      value={newAccountForm.followers}
                      onChange={(e) => setNewAccountForm({ ...newAccountForm, followers: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Theme Accent Color</label>
                    <input
                      type="color"
                      value={newAccountForm.themeColor}
                      onChange={(e) => setNewAccountForm({ ...newAccountForm, themeColor: e.target.value })}
                      className="w-full h-8 bg-neutral-950 border border-neutral-800 rounded-xl cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">Vibe / Mode</label>
                  <input
                    type="text"
                    value={newAccountForm.mode}
                    onChange={(e) => setNewAccountForm({ ...newAccountForm, mode: e.target.value })}
                    placeholder="e.g. Sad & Lonely / Midnight Thoughts"
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">Permanent Signature Tone</label>
                  <input
                    type="text"
                    value={newAccountForm.signatureVoice}
                    onChange={(e) => setNewAccountForm({ ...newAccountForm, signatureVoice: e.target.value })}
                    placeholder="e.g. Deep, quiet, philosophical, razor-sharp existential truth"
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Permanent Signature Sign-off (English)
                  </label>
                  <input
                    type="text"
                    value={newAccountForm.signatureSignoff}
                    onChange={(e) => setNewAccountForm({ ...newAccountForm, signatureSignoff: e.target.value })}
                    placeholder="— Crafting resilient systems. DM 'AUDIT' to build your next AI site."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setIsAddingNewAccount(false)}
                    className="px-4 py-2 text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-500 text-neutral-950 rounded-xl cursor-pointer"
                  >
                    Add Channel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Edit Account Modal */}
          {editingAccount && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <form
                onSubmit={handleSaveAccountEdit}
                className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <h4 className="text-sm font-bold text-neutral-100">
                    Edit Account: {editingAccount.handle}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setEditingAccount(null)}
                    className="text-neutral-500 hover:text-neutral-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Handle</label>
                    <input
                      type="text"
                      value={editingAccount.handle}
                      onChange={(e) => setEditingAccount({ ...editingAccount, handle: e.target.value })}
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Account Name</label>
                    <input
                      type="text"
                      value={editingAccount.name}
                      onChange={(e) => setEditingAccount({ ...editingAccount, name: e.target.value })}
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Followers Count</label>
                    <input
                      type="number"
                      value={editingAccount.followers}
                      onChange={(e) => setEditingAccount({ ...editingAccount, followers: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">Theme Color</label>
                    <input
                      type="color"
                      value={editingAccount.themeColor}
                      onChange={(e) => setEditingAccount({ ...editingAccount, themeColor: e.target.value })}
                      className="w-full h-8 bg-neutral-950 border border-neutral-800 rounded-xl cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">Vibe Mode</label>
                  <input
                    type="text"
                    value={editingAccount.mode}
                    onChange={(e) => setEditingAccount({ ...editingAccount, mode: e.target.value })}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">Permanent Signature Tone</label>
                  <input
                    type="text"
                    value={editingAccount.signatureVoice}
                    onChange={(e) => setEditingAccount({ ...editingAccount, signatureVoice: e.target.value })}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Permanent Signature Sign-off (English)
                  </label>
                  <input
                    type="text"
                    value={editingAccount.signatureSignoff}
                    onChange={(e) => setEditingAccount({ ...editingAccount, signatureSignoff: e.target.value })}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-mono"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setEditingAccount(null)}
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
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
