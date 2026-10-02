import React, { useState, useEffect } from 'react';
import {
  AccountProfile,
  LoggedPostInsight,
  BrainConfig,
} from './types';
import { INITIAL_ACCOUNTS, INITIAL_LOGGED_POSTS } from './data/accounts';
import { ChannelWorkspace } from './components/ChannelWorkspace';
import { SelectAccountView } from './components/SelectAccountView';
import { AddPageModal } from './components/AddPageModal';
import { PostReactionsModal } from './components/PostReactionsModal';
import { PageSettingsModal } from './components/PageSettingsModal';
import { BrainSettingsModal } from './components/BrainSettingsModal';
import { ApiTestingGuideModal } from './components/ApiTestingGuideModal';
import { Check, Cpu, Plus, Users, RefreshCw, Terminal } from 'lucide-react';

export default function App() {
  // Navigation view: 'select_account' | 'workspace'
  const [currentView, setCurrentView] = useState<'select_account' | 'workspace'>('select_account');

  // Modals
  const [isAddPageOpen, setIsAddPageOpen] = useState(false);
  const [isPostReactionsOpen, setIsPostReactionsOpen] = useState(false);
  const [isPageSettingsOpen, setIsPageSettingsOpen] = useState(false);
  const [isBrainModalOpen, setIsBrainModalOpen] = useState(false);
  const [isApiGuideOpen, setIsApiGuideOpen] = useState(false);
  const [accountToEdit, setAccountToEdit] = useState<AccountProfile | null>(null);

  // Multi-Model Brain Configuration with persistent localStorage
  const [brainConfig, setBrainConfig] = useState<BrainConfig>(() => {
    try {
      const saved = localStorage.getItem('algoghost_brain_config_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.provider) return parsed;
      }
    } catch (e) {}
    return {
      provider: 'gemini',
      model: 'gemini-flash-latest',
      customApiKey: '',
    };
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSaveBrainConfig = (newConfig: BrainConfig) => {
    setBrainConfig(newConfig);
    try {
      localStorage.setItem('algoghost_brain_config_v4', JSON.stringify(newConfig));
    } catch (e) {}
    showToast(`Active AI Model: ${newConfig.provider.toUpperCase()} (${newConfig.model})`);
  };

  // Accounts with localStorage persistence
  const [accounts, setAccounts] = useState<AccountProfile[]>(() => {
    try {
      const saved = localStorage.getItem('algoghost_accounts_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return INITIAL_ACCOUNTS;
  });

  const [currentAccount, setCurrentAccount] = useState<AccountProfile>(() => accounts[0] || INITIAL_ACCOUNTS[0]);

  // Logged post insights with localStorage persistence
  const [loggedPosts, setLoggedPosts] = useState<LoggedPostInsight[]>(() => {
    try {
      const saved = localStorage.getItem('algoghost_logged_posts_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return INITIAL_LOGGED_POSTS;
  });

  // Sync accounts to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('algoghost_accounts_v5', JSON.stringify(accounts));
    } catch (e) {}
  }, [accounts]);

  // Sync logged posts to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('algoghost_logged_posts_v5', JSON.stringify(loggedPosts));
    } catch (e) {}
  }, [loggedPosts]);

  // Reset to original 4 accounts
  const handleResetToTailoredAccounts = () => {
    setAccounts(INITIAL_ACCOUNTS);
    setLoggedPosts(INITIAL_LOGGED_POSTS);
    setCurrentAccount(INITIAL_ACCOUNTS[0]);
    try {
      localStorage.setItem('algoghost_accounts_v5', JSON.stringify(INITIAL_ACCOUNTS));
      localStorage.setItem('algoghost_logged_posts_v5', JSON.stringify(INITIAL_LOGGED_POSTS));
    } catch (e) {}
    showToast('Reset to default 4 channels!');
  };

  const handleSelectAccount = (acc: AccountProfile) => {
    setCurrentAccount(acc);
    setCurrentView('workspace');
    showToast(`Active page: ${acc.handle}`);
  };

  const handleAddAccount = (newAcc: AccountProfile) => {
    const updated = [newAcc, ...accounts];
    setAccounts(updated);
    setCurrentAccount(newAcc);
    setCurrentView('workspace');
    showToast(`Channel ${newAcc.handle} connected successfully!`);
  };

  const handleUpdateAccount = (updatedAcc: AccountProfile) => {
    const updated = accounts.map((a) => (a.id === updatedAcc.id ? updatedAcc : a));
    setAccounts(updated);
    if (currentAccount?.id === updatedAcc.id) {
      setCurrentAccount(updatedAcc);
    }
    if (accountToEdit?.id === updatedAcc.id) {
      setAccountToEdit(updatedAcc);
    }
    showToast(`Saved settings for ${updatedAcc.handle}!`);
  };

  const handleOpenPageSettings = (acc?: AccountProfile) => {
    setAccountToEdit(acc || currentAccount);
    setIsPageSettingsOpen(true);
  };

  const handleDeleteAccount = (accountId: string) => {
    if (accounts.length <= 1) {
      showToast('You must keep at least 1 account.');
      return;
    }
    const remaining = accounts.filter((a) => a.id !== accountId);
    setAccounts(remaining);
    if (currentAccount?.id === accountId) {
      setCurrentAccount(remaining[0]);
    }
    showToast('Page removed.');
  };

  // Helper: Recalculate total reactions and post count on an account
  const recalculateAccountReactions = (accountId: string, allPosts: LoggedPostInsight[]) => {
    const postedForAccount = allPosts.filter(
      (p) => p.accountId === accountId && p.status !== 'draft'
    );
    const totalReactions = postedForAccount.reduce(
      (acc, p) => acc + (p.likes || 0) + (p.comments || 0) + (p.saves || 0) + (p.shares || 0),
      0
    );

    setAccounts((prevAccounts) =>
      prevAccounts.map((acc) => {
        if (acc.id === accountId) {
          return {
            ...acc,
            reactionsCount: totalReactions,
            postsCount: postedForAccount.length,
          };
        }
        return acc;
      })
    );

    if (currentAccount?.id === accountId) {
      setCurrentAccount((prev) => ({
        ...prev,
        reactionsCount: totalReactions,
        postsCount: postedForAccount.length,
      }));
    }
  };

  // Save new post or draft
  const handleSavePost = (newPost: LoggedPostInsight) => {
    const updated = [newPost, ...loggedPosts];
    setLoggedPosts(updated);
    try {
      localStorage.setItem('algoghost_logged_posts_v5', JSON.stringify(updated));
    } catch (e) {}

    if (newPost.status !== 'draft') {
      recalculateAccountReactions(newPost.accountId, updated);
    }
  };

  // Update existing post (e.g. edit reactions)
  const handleUpdatePost = (updatedPost: LoggedPostInsight) => {
    const updated = loggedPosts.map((p) => (p.id === updatedPost.id ? updatedPost : p));
    setLoggedPosts(updated);
    try {
      localStorage.setItem('algoghost_logged_posts_v5', JSON.stringify(updated));
    } catch (e) {}

    recalculateAccountReactions(updatedPost.accountId, updated);
  };

  // Delete post or draft
  const handleDeletePost = (postId: string) => {
    const postToDelete = loggedPosts.find((p) => p.id === postId);
    const updated = loggedPosts.filter((p) => p.id !== postId);
    setLoggedPosts(updated);
    try {
      localStorage.setItem('algoghost_logged_posts_v5', JSON.stringify(updated));
    } catch (e) {}

    if (postToDelete && postToDelete.status !== 'draft') {
      recalculateAccountReactions(postToDelete.accountId, updated);
    }
    showToast('Post removed.');
  };

  // Update reactions / post numbers on the active account
  const handleUpdateAccountReactions = (accountId: string, newTotalReactions: number) => {
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id === accountId) {
          return {
            ...acc,
            reactionsCount: newTotalReactions,
          };
        }
        return acc;
      })
    );

    if (currentAccount?.id === accountId) {
      setCurrentAccount((prev) => ({
        ...prev,
        reactionsCount: newTotalReactions,
      }));
    }

    showToast(`Updated post reactions count: ${newTotalReactions.toLocaleString()}!`);
  };

  const handleSavePostInsight = (insight: LoggedPostInsight) => {
    handleSavePost(insight);
  };

  const activePostInsight = loggedPosts.find((p) => p.accountId === currentAccount?.id) || loggedPosts[0];

  return (
    <div className="min-h-screen bg-[#0B0F17] text-white flex flex-col font-sans selection:bg-[#3B82F6]/30 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-[#151D2A] border border-[#243144] rounded-xl shadow-2xl text-xs text-white transition-all">
          <Check className="w-4 h-4 text-[#3B82F6]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Basic, Clean Top Navigation Bar */}
      <header className="border-b border-[#243144] bg-[#0B0F17] sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo & Navigation */}
          <div className="flex items-center gap-4">
            <div
              onClick={() => setCurrentView('select_account')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#151D2A] border border-[#243144] group-hover:border-[#3B82F6] flex items-center justify-center text-[#3B82F6] font-bold text-xs transition-colors">
                AG
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">AlgoGhost</span>
                <span className="text-[11px] text-[#8C9CB2] block font-mono">
                  Instagram Creator Engine
                </span>
              </div>
            </div>

            {/* View Switcher Tabs */}
            <div className="hidden sm:flex items-center gap-1.5 ml-4 pl-4 border-l border-[#243144] text-xs font-mono">
              <button
                type="button"
                onClick={() => setCurrentView('select_account')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  currentView === 'select_account'
                    ? 'bg-[#3B82F6] text-white font-bold'
                    : 'text-[#8C9CB2] hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>All Accounts ({accounts.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentView('workspace')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  currentView === 'workspace'
                    ? 'bg-[#3B82F6] text-white font-bold'
                    : 'text-[#8C9CB2] hover:text-white'
                }`}
              >
                <span>Idea Center</span>
                <span className="text-[10px] text-[#8C9CB2] font-normal">
                  ({currentAccount.handle})
                </span>
              </button>
            </div>
          </div>

          {/* Top Right Controls */}
          <div className="flex items-center gap-2.5">
            {/* Add New Page Button */}
            <button
              type="button"
              onClick={() => setIsAddPageOpen(true)}
              className="px-3 py-1.5 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Page</span>
            </button>

            {/* API & Cloudflare Testing Guide */}
            <button
              type="button"
              onClick={() => setIsApiGuideOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#243144] bg-[#151D2A] hover:bg-[#1f2937] hover:border-[#3B82F6] text-xs font-mono transition-colors cursor-pointer"
              title="API Testing Guide: Test locally with curl or deploy to Cloudflare"
            >
              <Terminal className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span className="hidden md:inline">API Guide</span>
            </button>

            {/* AI Model Button */}
            <button
              type="button"
              onClick={() => setIsBrainModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#243144] bg-[#151D2A] hover:bg-[#1f2937] hover:border-[#3B82F6] text-xs font-mono transition-colors cursor-pointer"
              title="Select AI Model: Gemini, OpenAI, Claude"
            >
              <Cpu className="w-3.5 h-3.5 text-[#3B82F6]" />
              <span className="text-[#8C9CB2] hidden md:inline">Brain:</span>
              <span className="text-white font-semibold">
                {brainConfig.provider === 'groq'
                  ? `Groq: ${brainConfig.model?.includes('70b') ? 'Llama 70B' : brainConfig.model?.includes('8b') ? 'Llama 8B' : 'LPU'}`
                  : brainConfig.provider === 'openai'
                  ? `GPT: ${brainConfig.model || 'gpt-4o'}`
                  : brainConfig.provider === 'claude'
                  ? `Claude: ${brainConfig.model?.includes('sonnet') ? 'Sonnet' : 'Haiku'}`
                  : brainConfig.customApiKey
                  ? `Gemini Pro`
                  : `Gemini Flash`}
              </span>
            </button>

            {/* Reset to 4 default channels */}
            <button
              type="button"
              onClick={handleResetToTailoredAccounts}
              className="p-1.5 text-xs text-[#8C9CB2] hover:text-white bg-[#151D2A] border border-[#243144] hover:border-[#3B82F6] rounded-xl transition-colors cursor-pointer"
              title="Reset to 4 default channels"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#3B82F6]" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {currentView === 'select_account' ? (
          <SelectAccountView
            accounts={accounts}
            onSelectAccount={handleSelectAccount}
            onOpenAddPage={() => setIsAddPageOpen(true)}
            onOpenPageSettings={(acc) => handleOpenPageSettings(acc)}
          />
        ) : (
          <ChannelWorkspace
            accounts={accounts}
            currentAccount={currentAccount}
            posts={loggedPosts}
            brainConfig={brainConfig}
            onSavePost={handleSavePost}
            onUpdatePost={handleUpdatePost}
            onDeletePost={handleDeletePost}
            onOpenBrainSettings={() => setIsBrainModalOpen(true)}
            onSelectAccount={handleSelectAccount}
            onUpdateAccount={handleUpdateAccount}
            onOpenPostReactionsModal={() => setIsPostReactionsOpen(true)}
            onOpenPageSettings={() => handleOpenPageSettings(currentAccount)}
            onBackToSelectAccount={() => setCurrentView('select_account')}
            onOpenApiGuide={() => setIsApiGuideOpen(true)}
          />
        )}
      </main>

      {/* Edit Page Settings Modal */}
      {accountToEdit && (
        <PageSettingsModal
          isOpen={isPageSettingsOpen}
          onClose={() => setIsPageSettingsOpen(false)}
          account={accountToEdit}
          onUpdateAccount={handleUpdateAccount}
          onDeleteAccount={handleDeleteAccount}
          canDelete={accounts.length > 1}
          onOpenPostReactions={() => {
            setIsPageSettingsOpen(false);
            setIsPostReactionsOpen(true);
          }}
        />
      )}

      {/* Add Page Modal (Beginner-Friendly Onboarding & Presets) */}
      <AddPageModal
        isOpen={isAddPageOpen}
        onClose={() => setIsAddPageOpen(false)}
        onAddAccount={handleAddAccount}
      />

      {/* Post Reactions & Views Tracker Modal */}
      <PostReactionsModal
        isOpen={isPostReactionsOpen}
        onClose={() => setIsPostReactionsOpen(false)}
        currentAccount={currentAccount}
        onUpdateAccountReactions={handleUpdateAccountReactions}
        onSavePostInsight={handleSavePostInsight}
        recentInsight={activePostInsight}
      />

      {/* AI Brain Settings Modal */}
      <BrainSettingsModal
        isOpen={isBrainModalOpen}
        onClose={() => setIsBrainModalOpen(false)}
        brainConfig={brainConfig}
        onSaveBrainConfig={handleSaveBrainConfig}
      />

      {/* API & Cloudflare Testing Guide Modal */}
      <ApiTestingGuideModal
        isOpen={isApiGuideOpen}
        onClose={() => setIsApiGuideOpen(false)}
        onOpenBrainSettings={() => setIsBrainModalOpen(true)}
      />

      {/* Basic Clean Footer */}
      <footer className="border-t border-[#243144] bg-[#0B0F17] py-4 px-4 sm:px-6 text-xs text-[#8C9CB2]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>AlgoGhost · 4-Channel Instagram Engine</span>
          <span className="font-mono text-[11px]">
            Active: {currentAccount.handle} · Model: {brainConfig.provider.toUpperCase()} ({brainConfig.model})
          </span>
        </div>
      </footer>
    </div>
  );
}
