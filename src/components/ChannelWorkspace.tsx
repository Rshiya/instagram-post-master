import React, { useState, useEffect } from 'react';
import {
  AccountProfile,
  BrainstormResult,
  BrainstormedIdea,
  ExpandedIdeaPackage,
  AspectRatio,
  BrainConfig,
  LoggedPostInsight,
} from '../types';
import {
  brainstormIdeasApi,
  expandIdeaToPromptsApi,
} from '../services/api';
import { EditPostReactionsModal } from './EditPostReactionsModal';
import {
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Edit3,
  Settings,
  ArrowRight,
  Hash,
  Eye,
  Film,
  Image as ImageIcon,
  Zap,
  Search,
  Music,
  BarChart2,
  Users,
  Heart,
  Plus,
  Archive,
  FileText,
  Bookmark,
  MessageSquare,
  Share2,
  Trash2,
  Send,
  CheckCircle2,
} from 'lucide-react';

interface ChannelWorkspaceProps {
  accounts: AccountProfile[];
  currentAccount: AccountProfile;
  posts: LoggedPostInsight[];
  brainConfig?: BrainConfig;
  onSavePost: (post: LoggedPostInsight) => void;
  onUpdatePost: (post: LoggedPostInsight) => void;
  onDeletePost: (postId: string) => void;
  onOpenBrainSettings?: () => void;
  onSelectAccount: (account: AccountProfile) => void;
  onUpdateAccount: (updatedAccount: AccountProfile) => void;
  onOpenPostReactionsModal: () => void;
  onOpenPageSettings: () => void;
  onBackToSelectAccount: () => void;
  onOpenApiGuide?: () => void;
}

export const ChannelWorkspace: React.FC<ChannelWorkspaceProps> = ({
  accounts,
  currentAccount,
  posts,
  brainConfig,
  onSavePost,
  onUpdatePost,
  onDeletePost,
  onOpenBrainSettings,
  onSelectAccount,
  onUpdateAccount,
  onOpenPostReactionsModal,
  onOpenPageSettings,
  onBackToSelectAccount,
  onOpenApiGuide,
}) => {
  // Navigation Sub-tab: 'idea_center' | 'posted_archive' | 'drafts'
  const [activeTab, setActiveTab] = useState<'idea_center' | 'posted_archive' | 'drafts'>('idea_center');

  // Idea Center State
  const [userIdeaInput, setUserIdeaInput] = useState('');
  const [recommendations, setRecommendations] = useState<BrainstormedIdea[]>([]);
  const [isGeneratingRecs, setIsGeneratingRecs] = useState(false);
  const [activeIdeaTitle, setActiveIdeaTitle] = useState<string>('');

  // 5 Results State
  const [expandedPackage, setExpandedPackage] = useState<ExpandedIdeaPackage | null>(null);
  const [isGenerating5Results, setIsGenerating5Results] = useState(false);
  const [videoLength, setVideoLength] = useState<number>(9);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('4:5');

  // Organized tags in workspace
  const [workspaceTags, setWorkspaceTags] = useState<string[]>(
    currentAccount.pinnedHashtags && currentAccount.pinnedHashtags.length > 0
      ? [...currentAccount.pinnedHashtags]
      : [`#${currentAccount.handle.replace('@', '')}`, '#3dweb', '#explorepage', '#viralreels']
  );
  const [newTagInput, setNewTagInput] = useState('');

  // Copy Feedback State
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Edit Reactions Modal State
  const [postToEditReactions, setPostToEditReactions] = useState<LoggedPostInsight | null>(null);
  const [isEditReactionsModalOpen, setIsEditReactionsModalOpen] = useState(false);

  // Success Feedback Message
  const [postSuccessMessage, setPostSuccessMessage] = useState<string | null>(null);

  const showPostNotice = (msg: string) => {
    setPostSuccessMessage(msg);
    setTimeout(() => setPostSuccessMessage(null), 4000);
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Filter posts for this specific page
  const pagePostedPosts = posts.filter(
    (p) => p.accountId === currentAccount.id && p.status !== 'draft'
  );
  const pageDrafts = posts.filter(
    (p) => p.accountId === currentAccount.id && p.status === 'draft'
  );

  const pageTotalReactions = pagePostedPosts.reduce(
    (acc, p) => acc + (p.likes || 0) + (p.comments || 0) + (p.saves || 0) + (p.shares || 0),
    0
  );

  const pageTotalViews = pagePostedPosts.reduce((acc, p) => acc + (p.views || 0), 0);

  // Generate / Update recommendations based on page info
  const handleUpdateRecommendations = async (overridePrompt?: string) => {
    setIsGeneratingRecs(true);
    try {
      const query = overridePrompt !== undefined ? overridePrompt : userIdeaInput;
      const res = await brainstormIdeasApi(currentAccount, query, undefined, brainConfig);
      if (res?.ideas && res.ideas.length > 0) {
        setRecommendations(res.ideas);
      }
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    } finally {
      setIsGeneratingRecs(false);
    }
  };

  // Run initial recommendations when account changes
  useEffect(() => {
    setExpandedPackage(null);
    setActiveIdeaTitle('');
    setWorkspaceTags(
      currentAccount.pinnedHashtags && currentAccount.pinnedHashtags.length > 0
        ? [...currentAccount.pinnedHashtags]
        : [`#${currentAccount.handle.replace('@', '')}`, '#3dweb', '#explorepage', '#viralreels']
    );
    handleUpdateRecommendations();
  }, [currentAccount.id]);

  // Generate the 5 Results based on user's answer or confirmed idea
  const handleGenerate5Results = async (ideaText?: string) => {
    const textToExpand = (ideaText || userIdeaInput).trim() || currentAccount.mode;
    setActiveIdeaTitle(textToExpand);
    setIsGenerating5Results(true);

    try {
      const res = await expandIdeaToPromptsApi({
        agreedText: textToExpand,
        account: currentAccount,
        videoLengthSeconds: videoLength,
        aspectRatio,
        brainConfig,
      });

      setExpandedPackage(res);

      if (res.seoTrendPrompt?.organizedTags && res.seoTrendPrompt.organizedTags.length > 0) {
        const merged = Array.from(new Set([...workspaceTags, ...res.seoTrendPrompt.organizedTags]));
        setWorkspaceTags(merged);
      }

      setTimeout(() => {
        const el = document.getElementById('five-generated-results');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error('Error generating 5 results:', err);
    } finally {
      setIsGenerating5Results(false);
    }
  };

  // Add tag to workspace
  const handleAddWorkspaceTag = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newTagInput.trim()) return;
    const formatted = newTagInput.trim().startsWith('#')
      ? newTagInput.trim()
      : `#${newTagInput.trim()}`;
    if (!workspaceTags.includes(formatted)) {
      setWorkspaceTags([...workspaceTags, formatted]);
    }
    setNewTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setWorkspaceTags(workspaceTags.filter((t) => t !== tagToRemove));
  };

  // Action: Mark as Posted (calculates initial realistic reactions and archives it)
  const handleFinishAndPost = (sourcePackage?: ExpandedIdeaPackage, title?: string) => {
    const pkg = sourcePackage || expandedPackage;
    const postTitle = title || activeIdeaTitle || pkg?.agreedText || 'Untitled Reel';

    // Simulate realistic performance metrics based on page followers count
    const followers = currentAccount.followers || 1000;
    const baseViews = Math.max(800, Math.floor(followers * (1.2 + Math.random() * 2.2)));
    const baseLikes = Math.floor(baseViews * (0.07 + Math.random() * 0.05));
    const baseComments = Math.max(12, Math.floor(baseLikes * (0.04 + Math.random() * 0.04)));
    const baseSaves = Math.max(28, Math.floor(baseLikes * (0.18 + Math.random() * 0.12)));
    const baseShares = Math.max(15, Math.floor(baseLikes * (0.09 + Math.random() * 0.08)));

    const newPostedItem: LoggedPostInsight = {
      id: `post_${Date.now()}`,
      accountId: currentAccount.id,
      status: 'posted',
      postTitle,
      postDate: new Date().toISOString().split('T')[0],
      postedDate: new Date().toISOString().split('T')[0],
      createdDate: new Date().toISOString().split('T')[0],
      format: 'Reel (9s Loop)',
      caption: pkg?.thumbnailCaptionInfo?.caption || pkg?.caption || '',
      imagePrompt: pkg?.imagePrompt || '',
      thumbnailPrompt: pkg?.thumbnailCaptionInfo?.thumbnailPrompt || '',
      tags: workspaceTags,
      views: baseViews,
      reach: Math.floor(baseViews * 0.85),
      likes: baseLikes,
      comments: baseComments,
      saves: baseSaves,
      shares: baseShares,
      notes: pkg?.thumbnailCaptionInfo?.postInfoNotes || 'Published from AlgoGhost Idea Center.',
    };

    onSavePost(newPostedItem);
    showPostNotice(
      `🎉 Post published & archived! Generated ${baseLikes.toLocaleString()} likes and ${baseViews.toLocaleString()} views!`
    );
    setActiveTab('posted_archive');
  };

  // Action: Save as Draft
  const handleSaveAsDraft = (sourcePackage?: ExpandedIdeaPackage, title?: string) => {
    const pkg = sourcePackage || expandedPackage;
    const draftTitle = title || activeIdeaTitle || pkg?.agreedText || 'Untitled Concept';

    const newDraft: LoggedPostInsight = {
      id: `draft_${Date.now()}`,
      accountId: currentAccount.id,
      status: 'draft',
      postTitle: draftTitle,
      postDate: new Date().toISOString().split('T')[0],
      createdDate: new Date().toISOString().split('T')[0],
      format: 'Reel (9s Loop)',
      caption: pkg?.thumbnailCaptionInfo?.caption || pkg?.caption || '',
      imagePrompt: pkg?.imagePrompt || '',
      thumbnailPrompt: pkg?.thumbnailCaptionInfo?.thumbnailPrompt || '',
      tags: workspaceTags,
      views: 0,
      reach: 0,
      likes: 0,
      comments: 0,
      saves: 0,
      shares: 0,
      notes: 'Saved draft awaiting publishing.',
    };

    onSavePost(newDraft);
    showPostNotice(`📝 Saved draft "${draftTitle.slice(0, 30)}..." to your Drafts!`);
    setActiveTab('drafts');
  };

  // Action: Publish existing Draft to Archive
  const handlePublishDraft = (draft: LoggedPostInsight) => {
    const followers = currentAccount.followers || 1000;
    const baseViews = Math.max(800, Math.floor(followers * (1.2 + Math.random() * 2.2)));
    const baseLikes = Math.floor(baseViews * (0.07 + Math.random() * 0.05));
    const baseComments = Math.max(12, Math.floor(baseLikes * (0.04 + Math.random() * 0.04)));
    const baseSaves = Math.max(28, Math.floor(baseLikes * (0.18 + Math.random() * 0.12)));
    const baseShares = Math.max(15, Math.floor(baseLikes * (0.09 + Math.random() * 0.08)));

    const updated: LoggedPostInsight = {
      ...draft,
      status: 'posted',
      postedDate: new Date().toISOString().split('T')[0],
      views: baseViews,
      reach: Math.floor(baseViews * 0.85),
      likes: baseLikes,
      comments: baseComments,
      saves: baseSaves,
      shares: baseShares,
    };

    onUpdatePost(updated);
    showPostNotice(`🎉 Draft published to Archive with ${baseLikes.toLocaleString()} initial likes!`);
    setActiveTab('posted_archive');
  };

  // Open Edit Reactions Modal for a specific post
  const handleOpenEditReactions = (post: LoggedPostInsight) => {
    setPostToEditReactions(post);
    setIsEditReactionsModalOpen(true);
  };

  return (
    <div className="w-full space-y-6">
      {/* Success Notification Banner */}
      {postSuccessMessage && (
        <div className="bg-[#151D2A] border border-[#3B82F6] rounded-2xl p-4 flex items-center justify-between text-xs text-white shadow-lg animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
            <span>{postSuccessMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setPostSuccessMessage(null)}
            className="text-[#8C9CB2] hover:text-white font-mono text-xs cursor-pointer ml-3"
          >
            ✕
          </button>
        </div>
      )}

      {/* 1. TOP BAR / ACCOUNT CONTROLS */}
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        {/* Account Info Pill & Switcher */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToSelectAccount}
            className="px-3 py-1.5 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] hover:border-[#3B82F6] rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Return to account selection screen"
          >
            <Users className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Switch Account</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white">
              {currentAccount.name}
            </span>
            <span className="text-xs font-mono text-[#3B82F6] bg-[#0B0F17] px-2.5 py-0.5 rounded-lg border border-[#243144]">
              {currentAccount.handle}
            </span>
          </div>
        </div>

        {/* Action Buttons: Page Settings & Post Reactions Tracker */}
        <div className="flex items-center gap-2">
          {/* Post Reactions & Views Tracker Button */}
          <button
            type="button"
            onClick={onOpenPostReactionsModal}
            className="px-3.5 py-1.5 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] hover:border-[#3B82F6] rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Change likes numbers and views count"
          >
            <BarChart2 className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span className="hidden sm:inline">Post Reactions & Views</span>
            <span className="sm:hidden">Reactions</span>
            <span className="text-[10px] font-mono text-[#3B82F6] bg-[#151D2A] px-1.5 py-0.2 rounded">
              {(currentAccount.reactionsCount || pageTotalReactions || 0).toLocaleString()}
            </span>
          </button>

          {/* Edit Page Settings Button */}
          <button
            type="button"
            onClick={onOpenPageSettings}
            className="px-3.5 py-1.5 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] hover:border-[#3B82F6] rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Edit page ID, followers, signature style & audience"
          >
            <Settings className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Edit Page Settings</span>
          </button>
        </div>
      </div>

      {/* 2. PAGE OVERVIEW BANNER */}
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#8C9CB2]">CORE IDEA:</span>
              <span className="text-white font-medium">{currentAccount.mode}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#8C9CB2]">SIGNATURE STYLE:</span>
              <span className="text-[#8C9CB2]">{currentAccount.signatureVoice}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#0B0F17] px-3.5 py-1.5 rounded-xl border border-[#243144] text-center">
              <span className="text-[10px] text-[#8C9CB2] uppercase font-mono block">Followers</span>
              <span className="text-sm font-bold text-white">
                {(currentAccount.followers || 0).toLocaleString()}
              </span>
            </div>

            <div className="bg-[#0B0F17] px-3.5 py-1.5 rounded-xl border border-[#243144] text-center">
              <span className="text-[10px] text-[#8C9CB2] uppercase font-mono block">Total Reactions</span>
              <span className="text-sm font-bold text-[#3B82F6]">
                {(currentAccount.reactionsCount || pageTotalReactions || 0).toLocaleString()}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenPageSettings}
              className="p-2.5 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] hover:border-[#3B82F6] rounded-xl text-[#8C9CB2] hover:text-white transition-colors cursor-pointer"
              title="Edit Page Settings"
            >
              <Edit3 className="w-4 h-4 text-[#3B82F6]" />
            </button>
          </div>
        </div>

        <div className="pt-2.5 border-t border-[#243144] text-xs text-[#8C9CB2]">
          <strong className="text-white font-mono">LOCKED SIGNOFF:</strong> "{currentAccount.signatureSignoff}"
        </div>
      </div>

      {/* 3. SEGMENTED TABS: IDEA CENTER | POSTED ARCHIVE | DRAFTS */}
      <div className="flex items-center gap-2 border-b border-[#243144] pb-2 text-xs font-mono">
        <button
          type="button"
          onClick={() => setActiveTab('idea_center')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 font-bold ${
            activeTab === 'idea_center'
              ? 'bg-[#3B82F6] text-white shadow'
              : 'bg-[#151D2A] text-[#8C9CB2] hover:text-white border border-[#243144]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Idea Center</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('posted_archive')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 font-bold ${
            activeTab === 'posted_archive'
              ? 'bg-[#3B82F6] text-white shadow'
              : 'bg-[#151D2A] text-[#8C9CB2] hover:text-white border border-[#243144]'
          }`}
        >
          <Archive className="w-3.5 h-3.5" />
          <span>Posted Archive ({pagePostedPosts.length})</span>
          <span className="text-[10px] font-normal opacity-80 hidden sm:inline">
            · {pageTotalReactions.toLocaleString()} reactions
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('drafts')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 font-bold ${
            activeTab === 'drafts'
              ? 'bg-[#3B82F6] text-white shadow'
              : 'bg-[#151D2A] text-[#8C9CB2] hover:text-white border border-[#243144]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Drafts ({pageDrafts.length})</span>
        </button>
      </div>

      {/* 4. TAB CONTENT 1: IDEA CENTER */}
      {activeTab === 'idea_center' && (
        <div className="space-y-6">
          {/* IDEA PROMPT INPUT & RECOMMENDATIONS */}
          <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#3B82F6]" />
                <span>What do you think will be a good idea for today?</span>
              </h2>
              <p className="text-xs text-[#8C9CB2] leading-relaxed">
                Tell us your thought or topic, or pick from recommendations generated from {currentAccount.handle}'s page profile.
              </p>
            </div>

            {/* User Input & Action Buttons */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={userIdeaInput}
                  onChange={(e) => setUserIdeaInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleGenerate5Results();
                    }
                  }}
                  placeholder={`e.g. "From 3D websites to AI algorithms", or enter your concept here...`}
                  className="flex-1 px-4 py-3 bg-[#0B0F17] border border-[#243144] focus:border-[#3B82F6] rounded-xl text-xs text-white placeholder-[#8C9CB2] focus:outline-none transition-colors"
                />

                <button
                  type="button"
                  onClick={() => handleGenerate5Results()}
                  disabled={isGenerating5Results}
                  className="px-6 py-3 bg-[#3B82F6] hover:bg-blue-600 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0"
                >
                  {isGenerating5Results ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generating 5 Results...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate 5 Results</span>
                    </>
                  )}
                </button>
              </div>

              {/* Update / New Recommendations Button */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-mono text-[#8C9CB2] uppercase">
                  Recommendations based on page info:
                </span>

                <button
                  type="button"
                  onClick={() => handleUpdateRecommendations()}
                  disabled={isGeneratingRecs}
                  className="text-xs text-[#3B82F6] hover:text-blue-400 flex items-center gap-1.5 transition-colors cursor-pointer font-mono"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingRecs ? 'animate-spin' : ''}`} />
                  <span>Update / Get New Recommendations</span>
                </button>
              </div>
            </div>

            {/* Recommendations Cards Grid */}
            {recommendations.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {recommendations.map((rec, i) => (
                  <div
                    key={rec.id || i}
                    className="bg-[#0B0F17] border border-[#243144] hover:border-[#3B82F6] rounded-xl p-4 flex flex-col justify-between space-y-3 transition-all text-xs"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold text-[#3B82F6] bg-[#151D2A] px-2 py-0.5 rounded">
                          IDEA #{i + 1}
                        </span>
                        <span className="text-[10px] font-mono text-[#8C9CB2]">
                          {rec.format}
                        </span>
                      </div>

                      <h4 className="font-bold text-white leading-snug">
                        {rec.title}
                      </h4>

                      <p className="text-[11px] text-[#8C9CB2] italic">
                        "{rec.hookText}"
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setUserIdeaInput(rec.title);
                        handleGenerate5Results(`${rec.title}: ${rec.hookText}`);
                      }}
                      disabled={isGenerating5Results}
                      className="w-full py-2 px-3 bg-[#151D2A] hover:bg-[#3B82F6] text-white rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                      <span>Use This Idea & Generate 5 Results</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* THE 5 GENERATED RESULTS */}
          {expandedPackage && (
            <div id="five-generated-results" className="bg-[#151D2A] border border-[#3B82F6] rounded-2xl p-6 space-y-6">
              {/* Header with Post Actions */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#243144] pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#3B82F6] uppercase font-bold tracking-wider">
                    Confirmed Idea Package (5 Results Ready)
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {activeIdeaTitle || expandedPackage.agreedText}
                  </h3>
                </div>

                {/* Actions: Finish & Mark as Posted OR Save as Draft */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSaveAsDraft()}
                    className="px-3.5 py-2 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] hover:border-[#3B82F6] text-xs text-white rounded-xl flex items-center gap-1.5 font-semibold transition-colors cursor-pointer"
                    title="Save this package as a draft"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-[#3B82F6]" />
                    <span>Save as Draft</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFinishAndPost()}
                    className="px-4 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow"
                    title="Publish and log reactions in your Posted Archive"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Finish & Mark as Posted</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleGenerate5Results(activeIdeaTitle)}
                    disabled={isGenerating5Results}
                    className="p-2 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] text-xs text-[#8C9CB2] hover:text-white rounded-xl transition-colors cursor-pointer"
                    title="Regenerate results"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-[#3B82F6] ${isGenerating5Results ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Results List 1 to 5 */}
              <div className="space-y-5">
                {/* RESULT 1: PROMPT FOR SEARCHING FOR SEO BASED ON TOPIC & ANALYSIS */}
                <div className="bg-[#0B0F17] border border-[#243144] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#243144] pb-2.5">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-[11px] font-mono font-bold">1</span>
                      <Search className="w-4 h-4 text-[#3B82F6]" />
                      <span>Prompt for Searching for SEO & Finding Trends</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopy(expandedPackage.seoTrendPrompt.searchPrompt, 'seo_prompt')}
                      className="px-2.5 py-1 rounded bg-[#151D2A] hover:bg-[#243144] border border-[#243144] text-[11px] text-white flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedKey === 'seo_prompt' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Copied Prompt!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#3B82F6]" />
                          <span>Copy SEO Prompt</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* The Search Prompt */}
                  <div className="space-y-1.5 text-xs">
                    <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                      AI Trend Analysis Prompt:
                    </span>
                    <p className="text-xs text-[#8C9CB2] font-mono leading-relaxed bg-[#151D2A] p-3 rounded-lg border border-[#243144] select-all">
                      {expandedPackage.seoTrendPrompt.searchPrompt}
                    </p>
                  </div>

                  {/* Recommended Keywords */}
                  <div className="space-y-1.5 text-xs">
                    <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                      Recommended Search Queries on Explore / Search Engines:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {expandedPackage.seoTrendPrompt.targetKeywords.map((kw, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-[#151D2A] text-white rounded-lg border border-[#243144] font-mono text-xs flex items-center gap-2"
                        >
                          <span>"{kw}"</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(kw, `kw_${idx}`)}
                            className="text-[#8C9CB2] hover:text-white"
                            title="Copy query"
                          >
                            {copiedKey === `kw_${idx}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Organized Tags Workspace (User can add tags here) */}
                  <div className="space-y-2 pt-2 border-t border-[#243144]">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-[#8C9CB2] uppercase flex items-center gap-1.5">
                        <Hash className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>Organized Tags Workspace:</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => handleCopy(workspaceTags.join(' '), 'all_tags')}
                        className="text-[11px] text-[#3B82F6] hover:text-blue-400 font-mono flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === 'all_tags' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>Copy All Tags</span>
                      </button>
                    </div>

                    {/* Tags chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {workspaceTags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-[#151D2A] text-[#3B82F6] border border-[#243144] font-mono text-xs flex items-center gap-1.5"
                        >
                          <span>{tag}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(tag)}
                            className="text-[#8C9CB2] hover:text-red-400 text-xs ml-1"
                            title="Remove tag"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>

                    {/* Add Tag Input */}
                    <form onSubmit={handleAddWorkspaceTag} className="flex gap-2 pt-1 max-w-sm">
                      <input
                        type="text"
                        value={newTagInput}
                        onChange={(e) => setNewTagInput(e.target.value)}
                        placeholder="Add custom hashtag..."
                        className="flex-1 px-3 py-1.5 bg-[#151D2A] border border-[#243144] focus:border-[#3B82F6] rounded-lg text-xs text-white placeholder-[#8C9CB2] focus:outline-none font-mono"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-lg text-xs font-semibold cursor-pointer shrink-0"
                      >
                        + Add Tag
                      </button>
                    </form>
                  </div>
                </div>

                {/* RESULT 2: PROMPT FOR IMAGE GENERATION */}
                <div className="bg-[#0B0F17] border border-[#243144] rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#243144] pb-2.5">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-[11px] font-mono font-bold">2</span>
                      <ImageIcon className="w-4 h-4 text-[#3B82F6]" />
                      <span>Prompt for Image Generation (Midjourney / Flux / DALL-E)</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopy(expandedPackage.imagePrompt, 'img_prompt')}
                      className="px-2.5 py-1 rounded bg-[#151D2A] hover:bg-[#243144] border border-[#243144] text-[11px] text-white flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedKey === 'img_prompt' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#3B82F6]" />
                          <span>Copy Image Prompt</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <p className="text-xs text-[#8C9CB2] font-mono leading-relaxed bg-[#151D2A] p-3 rounded-lg border border-[#243144] select-all">
                      {expandedPackage.imagePrompt}
                    </p>
                    <div className="text-[11px] text-[#8C9CB2]">
                      <strong className="text-white">Director Notes:</strong> {expandedPackage.imageDirectorNotes}
                    </div>
                  </div>
                </div>

                {/* RESULT 3: PROMPT FOR THUMBNAIL, CAPTION & INFO */}
                <div className="bg-[#0B0F17] border border-[#243144] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#243144] pb-2.5">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-[11px] font-mono font-bold">3</span>
                      <Zap className="w-4 h-4 text-[#3B82F6]" />
                      <span>Prompt for Thumbnail, Caption & Post Info</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(expandedPackage.thumbnailCaptionInfo.thumbnailPrompt, 'thumb_prompt')}
                        className="px-2.5 py-1 rounded bg-[#151D2A] hover:bg-[#243144] border border-[#243144] text-[11px] text-white flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        {copiedKey === 'thumb_prompt' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                        <span>Copy Thumbnail Prompt</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(expandedPackage.thumbnailCaptionInfo.caption, 'cap_prompt')}
                        className="px-2.5 py-1 rounded bg-[#151D2A] hover:bg-[#243144] border border-[#243144] text-[11px] text-white flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        {copiedKey === 'cap_prompt' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                        <span>Copy Caption</span>
                      </button>
                    </div>
                  </div>

                  {/* Thumbnail Visual Prompt */}
                  <div className="space-y-1.5 text-xs">
                    <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                      Thumbnail Visual & Text Overlay Prompt:
                    </span>
                    <p className="text-xs text-[#8C9CB2] font-mono bg-[#151D2A] p-2.5 rounded-lg border border-[#243144] select-all">
                      {expandedPackage.thumbnailCaptionInfo.thumbnailPrompt}
                    </p>
                  </div>

                  {/* Ready Caption */}
                  <div className="space-y-1.5 text-xs">
                    <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                      Full Instagram Caption (with Locked Signature Signoff):
                    </span>
                    <div className="text-xs text-white leading-relaxed bg-[#151D2A] p-3 rounded-lg border border-[#243144] whitespace-pre-wrap select-all font-sans">
                      {expandedPackage.thumbnailCaptionInfo.caption}
                    </div>
                  </div>

                  {/* Post Info */}
                  <div className="text-[11px] text-[#8C9CB2] bg-[#151D2A] p-2.5 rounded-lg border border-[#243144]">
                    <strong className="text-white">Posting Info & Dwell Advice:</strong> {expandedPackage.thumbnailCaptionInfo.postInfoNotes}
                  </div>
                </div>

                {/* RESULT 4: JSON PROMPT FOR VIDEO GENERATION */}
                <div className="bg-[#0B0F17] border border-[#243144] rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#243144] pb-2.5">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-[11px] font-mono font-bold">4</span>
                      <Film className="w-4 h-4 text-[#3B82F6]" />
                      <span>JSON Prompt for Video Generation (Runway Gen-3 / Luma / Sora)</span>
                    </span>

                    <div className="flex items-center gap-2">
                      {/* Aspect Ratio */}
                      <div className="flex items-center gap-1 bg-[#151D2A] border border-[#243144] rounded-lg p-1 text-[10px] font-mono">
                        {(['4:5', '9:16', '1:1'] as AspectRatio[]).map((ar) => (
                          <button
                            key={ar}
                            type="button"
                            onClick={() => {
                              setAspectRatio(ar);
                              handleGenerate5Results(activeIdeaTitle);
                            }}
                            className={`px-1.5 py-0.5 rounded transition-colors ${
                              aspectRatio === ar ? 'bg-[#3B82F6] text-white font-bold' : 'text-[#8C9CB2] hover:text-white'
                            }`}
                          >
                            {ar}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            JSON.stringify(expandedPackage.videoBlueprint, null, 2),
                            'video_json'
                          )
                        }
                        className="px-2.5 py-1 rounded bg-[#151D2A] hover:bg-[#243144] border border-[#243144] text-[11px] text-white flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        {copiedKey === 'video_json' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                        <span>Copy Video JSON</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <pre className="text-[11px] text-[#8C9CB2] font-mono leading-relaxed bg-[#151D2A] p-3 rounded-lg border border-[#243144] max-h-52 overflow-y-auto select-all">
                      {JSON.stringify(expandedPackage.videoBlueprint, null, 2)}
                    </pre>
                    <div className="text-[11px] text-[#8C9CB2]">
                      <strong className="text-white">Video Blueprint:</strong> {expandedPackage.videoBlueprint.targetLengthSeconds}s target duration with speed ramps and audio drop markers.
                    </div>
                  </div>
                </div>

                {/* RESULT 5: NO COPYRIGHT MUSIC TYPE OR IDEA */}
                <div className="bg-[#0B0F17] border border-[#243144] rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#243144] pb-2.5">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-[11px] font-mono font-bold">5</span>
                      <Music className="w-4 h-4 text-[#3B82F6]" />
                      <span>No-Copyright Music Type & Audio Mood Match</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopy(expandedPackage.soundRecommendation.searchQuery, 'music_query')}
                      className="px-2.5 py-1 rounded bg-[#151D2A] hover:bg-[#243144] border border-[#243144] text-[11px] text-white flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedKey === 'music_query' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                      <span>Copy Music Query</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-[#151D2A] p-3 rounded-lg border border-[#243144] space-y-1">
                      <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                        Music Genre & Type:
                      </span>
                      <p className="text-xs text-white font-bold">
                        {expandedPackage.soundRecommendation.musicType}
                      </p>
                      <p className="text-[11px] text-[#8C9CB2]">
                        BPM: <strong className="text-white">{expandedPackage.soundRecommendation.bpm} BPM</strong> · Mood: {expandedPackage.soundRecommendation.trackMood}
                      </p>
                    </div>

                    <div className="bg-[#151D2A] p-3 rounded-lg border border-[#243144] space-y-1">
                      <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                        Royalty-Free Search Query & Explore Hack:
                      </span>
                      <p className="text-xs text-[#3B82F6] font-mono font-medium">
                        "{expandedPackage.soundRecommendation.searchQuery}"
                      </p>
                      <p className="text-[11px] text-[#8C9CB2]">
                        <strong className="text-white">1% Audio Hack:</strong> {expandedPackage.soundRecommendation.trendingAudioTrick}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. TAB CONTENT 2: POSTED ARCHIVE */}
      {activeTab === 'posted_archive' && (
        <div className="space-y-5">
          {/* Summary Banner */}
          <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#3B82F6] uppercase font-bold tracking-wider">
                Published Posts Archive
              </span>
              <h3 className="text-lg font-bold text-white">
                Posts Created & Published for {currentAccount.handle}
              </h3>
              <p className="text-xs text-[#8C9CB2]">
                Every post you finish and publish is archived here. You can view, track, and edit the reactions of each post at any time.
              </p>
            </div>

            {/* Total Stats Counters */}
            <div className="flex items-center gap-3">
              <div className="bg-[#0B0F17] px-4 py-2 rounded-xl border border-[#243144] text-center">
                <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">Published</span>
                <span className="text-base font-bold text-white">{pagePostedPosts.length}</span>
              </div>
              <div className="bg-[#0B0F17] px-4 py-2 rounded-xl border border-[#243144] text-center">
                <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">Total Reactions</span>
                <span className="text-base font-bold text-[#3B82F6]">{pageTotalReactions.toLocaleString()}</span>
              </div>
              <div className="bg-[#0B0F17] px-4 py-2 rounded-xl border border-[#243144] text-center">
                <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">Total Views</span>
                <span className="text-base font-bold text-white">{pageTotalViews.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Posts Grid / List */}
          {pagePostedPosts.length === 0 ? (
            <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0B0F17] border border-[#243144] flex items-center justify-center text-[#3B82F6] mx-auto">
                <Archive className="w-6 h-6" />
              </div>
              <div className="max-w-md mx-auto space-y-1">
                <h4 className="text-base font-bold text-white">No Posts in Archive Yet</h4>
                <p className="text-xs text-[#8C9CB2]">
                  Create an idea in the Idea Center, generate your 5 results, and click "Finish & Mark as Posted" to log your first published post.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('idea_center')}
                className="px-4 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Go to Idea Center</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {pagePostedPosts.map((post) => {
                const totalPostReactions =
                  (post.likes || 0) + (post.comments || 0) + (post.saves || 0) + (post.shares || 0);

                return (
                  <div
                    key={post.id}
                    className="bg-[#151D2A] border border-[#243144] hover:border-[#3B82F6] rounded-2xl p-5 space-y-4 transition-all"
                  >
                    {/* Top Row: Title, Date, Format */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#243144] pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                          Posted on {post.postedDate || post.postDate}
                        </span>
                        <h4 className="text-sm font-bold text-white leading-snug">
                          {post.postTitle}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono bg-[#0B0F17] text-[#3B82F6] px-2.5 py-1 rounded-lg border border-[#243144]">
                          {post.format || 'Reel (9s Loop)'}
                        </span>

                        <span className="text-[11px] font-mono bg-[#0B0F17] text-white px-2.5 py-1 rounded-lg border border-[#243144] font-bold">
                          ⚡ {totalPostReactions.toLocaleString()} reactions
                        </span>
                      </div>
                    </div>

                    {/* Reactions Counters Display */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
                      <div className="bg-[#0B0F17] p-2.5 rounded-xl border border-[#243144] text-center">
                        <span className="text-[10px] text-[#8C9CB2] uppercase flex items-center justify-center gap-1">
                          <Heart className="w-3 h-3 text-[#3B82F6]" />
                          <span>Likes</span>
                        </span>
                        <span className="text-sm font-bold text-white block mt-0.5">
                          {(post.likes || 0).toLocaleString()}
                        </span>
                      </div>

                      <div className="bg-[#0B0F17] p-2.5 rounded-xl border border-[#243144] text-center">
                        <span className="text-[10px] text-[#8C9CB2] uppercase flex items-center justify-center gap-1">
                          <Eye className="w-3 h-3 text-[#3B82F6]" />
                          <span>Views</span>
                        </span>
                        <span className="text-sm font-bold text-white block mt-0.5">
                          {(post.views || 0).toLocaleString()}
                        </span>
                      </div>

                      <div className="bg-[#0B0F17] p-2.5 rounded-xl border border-[#243144] text-center">
                        <span className="text-[10px] text-[#8C9CB2] uppercase flex items-center justify-center gap-1">
                          <MessageSquare className="w-3 h-3 text-[#3B82F6]" />
                          <span>Comments</span>
                        </span>
                        <span className="text-sm font-bold text-white block mt-0.5">
                          {(post.comments || 0).toLocaleString()}
                        </span>
                      </div>

                      <div className="bg-[#0B0F17] p-2.5 rounded-xl border border-[#243144] text-center">
                        <span className="text-[10px] text-[#8C9CB2] uppercase flex items-center justify-center gap-1">
                          <Bookmark className="w-3 h-3 text-[#3B82F6]" />
                          <span>Saves</span>
                        </span>
                        <span className="text-sm font-bold text-white block mt-0.5">
                          {(post.saves || 0).toLocaleString()}
                        </span>
                      </div>

                      <div className="bg-[#0B0F17] p-2.5 rounded-xl border border-[#243144] text-center col-span-2 sm:col-span-1">
                        <span className="text-[10px] text-[#8C9CB2] uppercase flex items-center justify-center gap-1">
                          <Share2 className="w-3 h-3 text-[#3B82F6]" />
                          <span>Shares</span>
                        </span>
                        <span className="text-sm font-bold text-white block mt-0.5">
                          {(post.shares || 0).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Caption Preview (if present) */}
                    {post.caption && (
                      <div className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] text-xs space-y-1">
                        <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                          Caption:
                        </span>
                        <p className="text-[#8C9CB2] line-clamp-2 leading-relaxed">
                          {post.caption}
                        </p>
                      </div>
                    )}

                    {/* Notes / Strategy */}
                    {post.notes && (
                      <p className="text-[11px] text-[#8C9CB2] italic">
                        "{post.notes}"
                      </p>
                    )}

                    {/* Action Buttons: Edit Reactions, Copy, Delete */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#243144] text-xs">
                      <div className="flex items-center gap-2">
                        {/* EDIT REACTIONS BUTTON */}
                        <button
                          type="button"
                          onClick={() => handleOpenEditReactions(post)}
                          className="px-3.5 py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow"
                          title="Edit the likes, views, comments, saves, and shares of this post"
                        >
                          <BarChart2 className="w-3.5 h-3.5" />
                          <span>Edit Reactions</span>
                        </button>

                        {post.caption && (
                          <button
                            type="button"
                            onClick={() => handleCopy(post.caption || '', `post_cap_${post.id}`)}
                            className="px-3 py-1.5 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] text-[#8C9CB2] hover:text-white rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            {copiedKey === `post_cap_${post.id}` ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-[#3B82F6]" />
                            )}
                            <span>Copy Caption</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete post "${post.postTitle}" from archive?`)) {
                            onDeletePost(post.id);
                          }
                        }}
                        className="p-2 text-[#8C9CB2] hover:text-red-400 hover:bg-[#0B0F17] rounded-xl transition-colors cursor-pointer"
                        title="Delete from Archive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 6. TAB CONTENT 3: DRAFTS */}
      {activeTab === 'drafts' && (
        <div className="space-y-5">
          {/* Header */}
          <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-[#3B82F6] uppercase font-bold tracking-wider">
                Unpublished Concepts & Ideas
              </span>
              <h3 className="text-lg font-bold text-white">
                Drafts for {currentAccount.handle}
              </h3>
              <p className="text-xs text-[#8C9CB2]">
                Drafts are kept separate from your live archive. When you are ready to publish, click "Finish & Mark as Posted" to log its reactions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('idea_center')}
              className="px-4 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create New Draft in Idea Center</span>
            </button>
          </div>

          {/* Drafts List */}
          {pageDrafts.length === 0 ? (
            <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0B0F17] border border-[#243144] flex items-center justify-center text-[#3B82F6] mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <div className="max-w-md mx-auto space-y-1">
                <h4 className="text-base font-bold text-white">No Saved Drafts</h4>
                <p className="text-xs text-[#8C9CB2]">
                  When brainstorming in the Idea Center, click "Save as Draft" to store ideas here without immediately posting them.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('idea_center')}
                className="px-4 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Go to Idea Center</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {pageDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="bg-[#151D2A] border border-[#243144] hover:border-[#3B82F6] rounded-2xl p-5 space-y-4 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#243144] pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                        Saved on {draft.createdDate || draft.postDate}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {draft.postTitle}
                      </h4>
                    </div>

                    <span className="text-[10px] font-mono bg-[#0B0F17] text-[#3B82F6] px-2.5 py-1 rounded-lg border border-[#243144] self-start sm:self-auto">
                      {draft.format || 'Reel (9s Loop)'}
                    </span>
                  </div>

                  {draft.caption && (
                    <div className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] text-xs space-y-1">
                      <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                        Caption Preview:
                      </span>
                      <p className="text-[#8C9CB2] line-clamp-2 leading-relaxed">
                        {draft.caption}
                      </p>
                    </div>
                  )}

                  {/* Draft Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#243144] text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePublishDraft(draft)}
                        className="px-3.5 py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow"
                        title="Publish and log initial reactions in archive"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Finish & Mark as Posted</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUserIdeaInput(draft.postTitle);
                          handleGenerate5Results(draft.postTitle);
                          setActiveTab('idea_center');
                        }}
                        className="px-3 py-1.5 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] text-[#8C9CB2] hover:text-white rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                        title="Open in Idea Center to edit prompts"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>Open in Idea Center</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete draft "${draft.postTitle}"?`)) {
                          onDeletePost(draft.id);
                        }
                      }}
                      className="p-2 text-[#8C9CB2] hover:text-red-400 hover:bg-[#0B0F17] rounded-xl transition-colors cursor-pointer"
                      title="Delete Draft"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 7. EDIT POST REACTIONS MODAL */}
      <EditPostReactionsModal
        isOpen={isEditReactionsModalOpen}
        onClose={() => {
          setIsEditReactionsModalOpen(false);
          setPostToEditReactions(null);
        }}
        post={postToEditReactions}
        onSave={(updatedPost) => {
          onUpdatePost(updatedPost);
          showPostNotice(`Updated reactions for "${updatedPost.postTitle.slice(0, 25)}..."!`);
        }}
      />
    </div>
  );
};
