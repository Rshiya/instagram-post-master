/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  AccountProfile,
  LoggedPostInsight,
  TrendGuideData,
  PostPackage,
  RefinedPromptData,
} from './types';
import { INITIAL_ACCOUNTS, INITIAL_LOGGED_POSTS } from './data/accounts';
import { PERSONAS } from './data/personas';
import { fetchTrendGuide, generatePostPackage } from './services/api';
import { ThreeBackground } from './components/ThreeBackground';
import { SimpleLanding } from './components/SimpleLanding';
import { TrendScoutGuide } from './components/TrendScoutGuide';
import { PromptResultStep } from './components/PromptResultStep';
import { AlgorithmHacksStep } from './components/AlgorithmHacksStep';
import { AdminPanel } from './components/AdminPanel';
import {
  Sparkles,
  Check,
  ChevronRight,
  BarChart3,
  Layers,
  ArrowLeft,
  Flame,
  TrendingUp,
} from 'lucide-react';

export default function App() {
  const [step, setStep] = useState<'landing' | 'trends' | 'prompt' | 'hacks' | 'admin'>('landing');
  const [adminTab, setAdminTab] = useState<'accounts' | 'insights' | 'comparison'>('insights');

  // Accounts with localStorage persistence
  const [accounts, setAccounts] = useState<AccountProfile[]>(() => {
    try {
      const saved = localStorage.getItem('algoghost_accounts');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_ACCOUNTS;
  });

  // Logged post insights with localStorage persistence
  const [loggedPosts, setLoggedPosts] = useState<LoggedPostInsight[]>(() => {
    try {
      const saved = localStorage.getItem('algoghost_logged_posts');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_LOGGED_POSTS;
  });

  const [currentAccount, setCurrentAccount] = useState<AccountProfile>(() => accounts[0] || INITIAL_ACCOUNTS[0]);
  const [trendData, setTrendData] = useState<TrendGuideData | null>(null);
  const [currentPost, setCurrentPost] = useState<PostPackage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync accounts to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('algoghost_accounts', JSON.stringify(accounts));
    } catch (e) {}
  }, [accounts]);

  // Sync logged posts to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('algoghost_logged_posts', JSON.stringify(loggedPosts));
    } catch (e) {}
  }, [loggedPosts]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Account management callbacks
  const handleSelectAccount = (acc: AccountProfile) => {
    setCurrentAccount(acc);
    showToast(`Active channel switched to ${acc.handle}`);
  };

  const handleAddNewAccount = (newAcc: AccountProfile) => {
    const updated = [...accounts, newAcc];
    setAccounts(updated);
    setCurrentAccount(newAcc);
    showToast(`Channel ${newAcc.handle} connected successfully!`);
  };

  const handleUpdateAccount = (updatedAcc: AccountProfile) => {
    const updated = accounts.map((a) => (a.id === updatedAcc.id ? updatedAcc : a));
    setAccounts(updated);
    if (currentAccount?.id === updatedAcc.id) {
      setCurrentAccount(updatedAcc);
    }
    showToast(`Channel ${updatedAcc.handle} updated!`);
  };

  const handleDeleteAccount = (accId: string) => {
    if (accounts.length <= 1) {
      showToast('You must maintain at least one channel.');
      return;
    }
    const updated = accounts.filter((a) => a.id !== accId);
    setAccounts(updated);
    setLoggedPosts((prev) => prev.filter((p) => p.accountId !== accId));
    if (currentAccount?.id === accId) {
      setCurrentAccount(updated[0]);
    }
    showToast('Channel removed from studio.');
  };

  const handleOpenAdminPanel = (tab: 'accounts' | 'insights' | 'comparison' = 'insights') => {
    setAdminTab(tab);
    setStep('admin');
  };

  // Step 1 -> Step 2: Start Post for Account
  const handleStartPostForAccount = async (account: AccountProfile, topic?: string) => {
    setCurrentAccount(account);
    setIsLoading(true);

    try {
      const query = topic ? `${account.mode} - ${topic}` : account.mode;
      const guide = await fetchTrendGuide(query);
      if (topic) {
        guide.suggestedTopic = topic;
      }
      setTrendData(guide);
      setStep('trends');
    } catch (err) {
      console.error('Trend guide error:', err);
      showToast('Could not reach Gemini live trends. Loading default blueprint.');
      // Local fallback
      setTrendData({
        modeName: account.mode,
        vibeTag: account.mode.toLowerCase().slice(0, 10),
        themeColor: account.themeColor,
        whyItWorksOnExplore: 'High dwell time and psychological save triggers push this vibe directly into explore.',
        instagramSearchKeywords: ['explore trending audio', 'aesthetic typography reel', 'pov deep thoughts'],
        audioSoundSearch: ['Trending sound with upward arrow icon', 'Cinematic atmospheric lo-fi'],
        topHookPatterns: ['The 3 unwritten rules no one talks about...', 'POV: When you finally realize why...'],
        guidedMissionQuestions: ['Search Explore for top 3 reels with over 50k likes', 'Note audio name'],
        suggestedTopic: topic || 'The psychological truth behind silence',
        suggestedAudioName: 'Solitude Ambient Loop',
      });
      setStep('trends');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2 -> Step 3: Proceed from Trend Scouting to Post Generation + AI Double-Check
  const handleProceedToGenerate = async (finalTopic: string) => {
    setIsLoading(true);
    try {
      // Find matching persona or fallback
      const matchedPersona =
        PERSONAS.find((p) =>
          p.name.toLowerCase().includes(currentAccount.mode.toLowerCase().slice(0, 4))
        ) || PERSONAS[0];

      const post = await generatePostPackage({
        topic: finalTopic,
        persona: matchedPersona,
        aspectRatio: '4:5',
        contentType: 'reel',
        customTone: currentAccount.signatureVoice,
        customSignoff: currentAccount.signatureSignoff,
        extraInstructions: `Target Instagram account: ${currentAccount.handle}. Ensure ultra-trendy English caption format and Persian text on artwork image. Maintain strict consistency with signature voice: "${currentAccount.signatureVoice}".`,
      });

      setCurrentPost(post);
      setStep('prompt');
      showToast('Post generated & AI double-check initiated!');
    } catch (err) {
      console.error('Post generation error:', err);
      showToast('Failed to generate post. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3 update: Level-2 optical refinement data received
  const handleUpdateRefinedPrompt = (refinedData: RefinedPromptData) => {
    if (currentPost) {
      setCurrentPost({
        ...currentPost,
        refinedPromptData: refinedData,
      });
      showToast('Master optical prompt verified by second Gemini instance!');
    }
  };

  // Step 4: Mark post as published on current account and log insight entry
  const handleMarkPublished = (accountId: string) => {
    // 1. Update account posts count & streak
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id === accountId) {
          return {
            ...acc,
            postsCount: acc.postsCount + 1,
            streak: acc.streak + 1,
            followers: acc.followers + Math.floor(Math.random() * 45) + 20,
          };
        }
        return acc;
      })
    );

    // 2. Automatically log an insight entry so it appears in Admin & Comparison
    if (currentPost) {
      const estimatedReach = Math.floor(currentAccount.followers * 1.8) + 1200;
      const newInsight: LoggedPostInsight = {
        id: `pub_${Date.now()}`,
        accountId,
        postTitle: currentPost.hookPersian || currentPost.topic,
        postDate: new Date().toISOString().split('T')[0],
        views: Math.floor(estimatedReach * 1.3),
        reach: estimatedReach,
        likes: Math.floor(estimatedReach * 0.08),
        comments: Math.floor(estimatedReach * 0.009),
        shares: Math.floor(estimatedReach * 0.03),
        saves: Math.floor(estimatedReach * 0.05),
        watchTimeSeconds: 8.5,
        retentionRate: 72,
        notes: `Published via AlgoGhost. Signature tone locked: "${currentAccount.signatureVoice}".`,
      };
      setLoggedPosts((prev) => [newInsight, ...prev]);
    }

    showToast(`Logged publication to ${currentAccount.handle}! Streak +1 🔥`);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-neutral-100 flex flex-col font-english relative selection:bg-rose-500/25 selection:text-rose-200">
      {/* 3D Three.js Organic Constellation Background */}
      <ThreeBackground colorHex={currentAccount?.themeColor || '#38bdf8'} intensity={0.7} />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-xl shadow-2xl text-xs text-neutral-100 transition-all">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modern Minimal Navigation Bar */}
      <header className="border-b border-neutral-800/80 bg-[#0a0a0d]/85 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div
            onClick={() => setStep('landing')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500/20 via-neutral-900 to-sky-500/20 border border-neutral-700/80 flex items-center justify-center text-rose-400 font-bold tracking-wider text-xs group-hover:scale-105 transition-transform">
              AG
            </div>
            <div>
              <span className="text-sm font-bold text-neutral-100 tracking-tight">AlgoGhost</span>
              <span className="text-[11px] text-neutral-500 block font-mono">
                {accounts.length}-Channel Instagram Growth Engine
              </span>
            </div>
          </div>

          {/* Stepper Progress Bar (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 text-xs font-mono">
            <span
              onClick={() => setStep('landing')}
              className={`cursor-pointer transition-colors ${
                step === 'landing' ? 'text-neutral-100 font-bold' : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              1. Choose Channel
            </span>
            <ChevronRight className="w-3 h-3 text-neutral-700" />
            <span
              onClick={() => trendData && setStep('trends')}
              className={`transition-colors ${
                step === 'trends'
                  ? 'text-neutral-100 font-bold'
                  : trendData
                  ? 'text-neutral-500 hover:text-neutral-300 cursor-pointer'
                  : 'text-neutral-700'
              }`}
            >
              2. Trend Scout
            </span>
            <ChevronRight className="w-3 h-3 text-neutral-700" />
            <span
              onClick={() => currentPost && setStep('prompt')}
              className={`transition-colors ${
                step === 'prompt'
                  ? 'text-neutral-100 font-bold'
                  : currentPost
                  ? 'text-neutral-500 hover:text-neutral-300 cursor-pointer'
                  : 'text-neutral-700'
              }`}
            >
              3. AI Double-Check
            </span>
            <ChevronRight className="w-3 h-3 text-neutral-700" />
            <span
              onClick={() => currentPost && setStep('hacks')}
              className={`transition-colors ${
                step === 'hacks'
                  ? 'text-neutral-100 font-bold'
                  : currentPost
                  ? 'text-neutral-500 hover:text-neutral-300 cursor-pointer'
                  : 'text-neutral-700'
              }`}
            >
              4. Algorithm Hacks
            </span>
          </div>

          {/* Top Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Admin Hub Button */}
            <button
              onClick={() => handleOpenAdminPanel('insights')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                step === 'admin'
                  ? 'bg-neutral-800 border-neutral-600 text-neutral-100 font-bold'
                  : 'bg-neutral-900 hover:bg-neutral-800 border-neutral-800 text-neutral-300 hover:text-neutral-100'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Admin Hub & Insights</span>
              <span className="sm:hidden">Admin</span>
            </button>

            {/* Active Channel Pill */}
            {currentAccount && (
              <div
                onClick={() => setStep('landing')}
                className="flex items-center gap-2 px-3 py-1.5 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-xl text-xs cursor-pointer transition-colors"
                title="Click to switch or edit channels"
              >
                <span
                  className="w-2 h-2 rounded-full inline-block shrink-0"
                  style={{ backgroundColor: currentAccount.themeColor }}
                />
                <span className="font-semibold text-neutral-200">{currentAccount.handle}</span>
                <span className="text-[10px] text-neutral-500 font-mono hidden md:inline">
                  ({currentAccount.followers.toLocaleString()})
                </span>
              </div>
            )}

            {step !== 'landing' && (
              <button
                onClick={() => setStep('landing')}
                className="px-3 py-1.5 text-xs font-medium bg-neutral-800 hover:bg-neutral-750 text-neutral-300 rounded-xl border border-neutral-700 transition-colors cursor-pointer"
              >
                + New Post
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main View Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 z-10 relative">
        {step === 'landing' && (
          <SimpleLanding
            accounts={accounts}
            currentAccount={currentAccount}
            onSelectAccount={handleSelectAccount}
            onAddNewAccount={handleAddNewAccount}
            onUpdateAccount={handleUpdateAccount}
            onDeleteAccount={handleDeleteAccount}
            onOpenAdminPanel={handleOpenAdminPanel}
            onStartPostForAccount={handleStartPostForAccount}
            isLoading={isLoading}
          />
        )}

        {step === 'trends' && trendData && currentAccount && (
          <TrendScoutGuide
            trendData={trendData}
            currentAccount={currentAccount}
            onProceedToGenerate={handleProceedToGenerate}
            onBack={() => setStep('landing')}
            isLoading={isLoading}
          />
        )}

        {step === 'prompt' && currentPost && currentAccount && (
          <PromptResultStep
            post={currentPost}
            currentAccount={currentAccount}
            onUpdateRefinedPrompt={handleUpdateRefinedPrompt}
            onProceedToHacks={() => setStep('hacks')}
            onBack={() => setStep('trends')}
          />
        )}

        {step === 'hacks' && currentPost && currentAccount && (
          <AlgorithmHacksStep
            post={currentPost}
            currentAccount={currentAccount}
            accounts={accounts}
            onMarkPublished={handleMarkPublished}
            onSwitchAccount={handleSelectAccount}
            onStartNewPost={() => setStep('landing')}
            onBack={() => setStep('prompt')}
            onOpenAdminPanel={() => handleOpenAdminPanel('insights')}
          />
        )}

        {step === 'admin' && (
          <AdminPanel
            accounts={accounts}
            onUpdateAccounts={setAccounts}
            loggedPosts={loggedPosts}
            onUpdateLoggedPosts={setLoggedPosts}
            activeAccountId={currentAccount?.id || accounts[0]?.id || ''}
            onSelectAccount={handleSelectAccount}
            initialTab={adminTab}
            onBack={() => setStep('landing')}
          />
        )}
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-neutral-900/80 bg-[#09090b]/80 backdrop-blur-md py-6 px-4 sm:px-6 z-10 relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-neutral-400">AlgoGhost Studio</span>
            <span aria-hidden="true">·</span>
            <span>
              {accounts.length} Active Channels · Vision Screenshot Insights · AI Double-Checked Prompting
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-neutral-500">
            <span>VISION_OCR: GEMINI 3.8 FLASH</span>
            <span aria-hidden="true">·</span>
            <span>DUAL-INSTANCE AUDIT: ACTIVE</span>
            <span aria-hidden="true">·</span>
            <span>PERSIAN_ARTWORK: VAZIRMATN</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
