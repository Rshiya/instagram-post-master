import React, { useState } from 'react';
import { PostPackage, AccountProfile } from '../types';
import {
  Flame,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Zap,
  TrendingUp,
  ShieldAlert,
  Users,
  Film,
  Sparkles,
  Trophy,
  BookOpen,
  Eye,
  Bookmark,
  Send,
  MessageCircle,
  Cpu,
  Layers,
} from 'lucide-react';

interface AlgorithmHacksStepProps {
  post: PostPackage;
  currentAccount: AccountProfile;
  accounts: AccountProfile[];
  onMarkPublished: (accountId: string) => void;
  onSwitchAccount: (account: AccountProfile) => void;
  onStartNewPost: () => void;
  onBack: () => void;
  onOpenAdminPanel: () => void;
}

export const AlgorithmHacksStep: React.FC<AlgorithmHacksStepProps> = ({
  post,
  currentAccount,
  accounts,
  onMarkPublished,
  onSwitchAccount,
  onStartNewPost,
  onBack,
  onOpenAdminPanel,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [published, setPublished] = useState(false);
  const [selectedHackIdx, setSelectedHackIdx] = useState<number | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handlePublishClick = () => {
    setPublished(true);
    onMarkPublished(currentAccount.id);
  };

  const masterHacks = [
    {
      title: '0-1.5s Optical Stop-Rate Formula',
      category: 'EYE-TRACKING / DWELL TIME',
      color: '#ef4444',
      badge: 'PRIORITY 1',
      summary: 'Never start with a fade-in. First frame must deliver high visual contrast with the bold English punchline.',
      fullExplanation:
        'Instagram algorithm monitors the "Dwell Time" of the first 1.5 seconds. If over 65% of scrollers pause for more than 1.5s, the post is flagged as high-affinity and syndicated to the Explore feed. Start with an immediate punch, bold Plus Jakarta Sans typography, and zero introductory filler.',
      actionChecklist: [
        'Place the bold English headline directly in the visual upper-third on frame 0:00.',
        'Ensure the subject has high contrast against the background plate.',
        'Use an audio riser or swoosh SFX that triggers an auditory alert within 0.4s.',
      ],
      algorithmMetric: 'Boosts Explore Initial Seed Audience from 500 to 15,000 users.',
    },
    {
      title: 'The 3-Second Curiosity Cliffhanger',
      category: 'RETENTION VELOCITY',
      color: '#38bdf8',
      badge: 'COMPLETION HACK',
      summary: 'Pose an unresolvable paradoxical question at second 2.8 so the user cannot scroll away.',
      fullExplanation:
        'The Instagram recommendation engine penalizes videos where drop-off occurs at second 2 to 3. By inserting a paradoxical claim (e.g., "The real reason traditional SEO is dying in 2026 has nothing to do with backlinks..."), you bridge the drop-off chasm and pull viewers through to the 8-second mark.',
      actionChecklist: [
        'Introduce the paradox between 0:02.0s and 0:03.0s.',
        'Delay the resolution to the final 2 seconds.',
        'Use animated ellipsis or question prompts to signal more valuable info is coming.',
      ],
      algorithmMetric: 'Maintains >75% completion rate, the threshold for Explore syndication.',
    },
    {
      title: 'The Save-to-Reach Ratio (The Explore King)',
      category: 'ALGORITHM WEIGHT #1',
      color: '#10b981',
      badge: 'TOP WEIGHTED METRIC',
      summary: 'Saves are weighted 4x higher than Likes by Meta’s ranking system because they signal long-term utility.',
      fullExplanation:
        'When an account achieves a Save-to-Reach ratio above 5%, Instagram’s feed classifier categorizes the content as high-value evergreen knowledge. This pushes the post from the follower feed directly into the top row of the Explore grid.',
      actionChecklist: [
        'Structure the post as a 3-point mental model, checklist, or architectural rule.',
        'Include an explicit call: "Save this roadmap before hiring your next web developer or agency".',
        'Add bookmark icon cue in the bottom right corner.',
      ],
      algorithmMetric: '1 Save = Equivalent algorithmic push of 6 standard likes.',
    },
    {
      title: 'The Share-to-DM Viral Velocity Loop',
      category: 'PRIVATE MESSENGER',
      color: '#fbbf24',
      badge: 'VIRAL MULTIPLIER',
      summary: 'Direct Message forwards trigger Instagram’s private graph multiplier, pushing you into friends’ feeds.',
      fullExplanation:
        'Instagram leadership publicly confirmed that DM shares are the single fastest-growing signal for viral distribution. Content that makes someone think of a co-founder, colleague, or friend spreads exponentially through DMs.',
      actionChecklist: [
        'Write high-leverage English copy that articulates a technical truth builders discuss privately.',
        'Prompt the viewer: "Send this to the builder who needs to see this architecture."',
        'Ensure the thumbnail preview in DMs looks intriguing with clear typography.',
      ],
      algorithmMetric: 'Posts with >100 DM shares enter explore within 90 minutes.',
    },
    {
      title: 'The Freelance Client Inbound Funnel ("Comment AUDIT")',
      category: 'CLIENT CONVERSION',
      color: '#00f2fe',
      badge: 'REVENUE CONVERTER',
      summary: 'Convert Explore traffic into $5k-$15k custom website and AI consulting clients via automated DM delivery.',
      fullExplanation:
        'Virality without monetization is wasted attention. By combining physical luxury job-site credibility with high-level AI/AEO insights and instructing viewers to "Comment AUDIT", you funnel qualified business owners and founders directly into your DMs for website audits and project quotes.',
      actionChecklist: [
        'Include a clear client CTA in the caption: "Comment AUDIT for my free 2026 Website & AEO Roadmap".',
        'Deliver a high-value PDF roadmap instantly in DMs via automated responder.',
        'Follow up with an invitation to book a 15-minute architecture call for custom web development.',
      ],
      algorithmMetric: 'Converts 2-5% of post comments into booked client discovery calls.',
    },
    {
      title: 'The 45-Minute Comment Velocity Window',
      category: 'ENGAGEMENT ACCELERATION',
      color: '#a855f7',
      badge: 'MANYCHAT FUNNEL',
      summary: 'Instagram measures comment speed in the first 45 minutes to calculate organic momentum.',
      fullExplanation:
        'The first 45 minutes determine whether a post stays within your existing followers or breaks out to non-followers. Asking for a single trigger word ("Comment KEY" or "Comment VOID") allows automated DM tools (ManyChat) to instantly reply, creating an active comment-response conversation loop.',
      actionChecklist: [
        'Ask viewers to comment one single capital word (e.g. "VOID" or "IRON").',
        'Set up automated ManyChat response to send the PDF / audio breakdown within 3 seconds.',
        'Reply to the first 25 comments manually to double comment count instantly.',
      ],
      algorithmMetric: 'Doubles comment volume, triggering Explore velocity alerts.',
    },
    {
      title: 'Photoshop 2.5D Parallax & Living Motion',
      category: 'VISUAL FIDELITY',
      color: '#ec4899',
      badge: 'AFTER EFFECTS RECIPE',
      summary: 'Isolate subject, fill background with Content-Aware, and push camera forward on Z-axis with puppet breathing.',
      fullExplanation:
        'Static photos get 40% lower dwell time than motion videos. By taking your AI-generated Midjourney/Gemini image, isolating the subject in Photoshop, and applying a slow 2.5D Z-axis camera push with a 2.5-second breathing loop on the chest, you turn a still into an hypnotic living video loop.',
      actionChecklist: [
        'In Photoshop: Select Subject -> Layer Via Copy. Content-Aware fill the background.',
        'In After Effects: Position background at Z: +250px with 8px blur; push 3D camera -120px over 7s.',
        'Apply Puppet Pin on chest with expression: wiggle(0.4, 1.8) for breathing pulse.',
      ],
      algorithmMetric: 'Converts photo dwell time (1.2s) into video watch-time (8.4s).',
    },
    {
      title: 'The 160% ➔ 100% ➔ 70% Speed Ramp Pacing Curve',
      category: 'GRAPH EDITOR MOTION',
      color: '#6366f1',
      badge: 'DOPAMINE CADENCE',
      summary: 'Start playback at 160% speed for 0.8s, ease to 100%, and slow to 70% slow-mo on the punchline.',
      fullExplanation:
        'The human eye habituates to constant velocity within 2 seconds. Modulating speed through dynamic speed ramping in the After Effects Graph Editor keeps the dopamine receptors engaged and prevents drop-off during the middle section of the video.',
      actionChecklist: [
        '0:00 to 0:00.8s: 160% speed (high adrenaline camera punch).',
        '0:00.8 to 0:05.5s: 100% speed (clear readable pacing for high-impact English text).',
        '0:05.5 to 0:08.0s: 70% slow-mo (heavy emotional weight on the signature punchline).',
      ],
      algorithmMetric: 'Eliminates mid-video drop-off curve entirely.',
    },
    {
      title: '4-Tier Stepped Hashtag Matrix (Explore Crawl Engine)',
      category: 'SEMANTIC INDEXING',
      color: '#14b8a6',
      badge: 'CRAWLER ARCHITECTURE',
      summary: 'Never use only 2M+ giant tags. Crawl Tier 3 (10k-100k) first, then unlock the millions feed.',
      fullExplanation:
        'The Instagram hashtag crawler tests posts in a progressive funnel: Tier 3 (Low Competition 10k-100k) where your post easily ranks in "Top Posts" for hours. Once the algorithm observes strong click-through, it promotes the post to Tier 2 (Target Niche Industry 100k-500k), and finally Tier 1 (Explore Giants).',
      actionChecklist: [
        'Tier 1 (Broad Explore 500k-2M): 5 tags.',
        'Tier 2 (Target Niche / Industry 100k-500k): 5 tags.',
        'Tier 3 (Low Competition 10k-100k): 4 tags.',
        'Tier 4 (Signature Brand Anchor): 2 tags.',
      ],
      algorithmMetric: 'Guaranteed top ranking on at least 3 hashtags within 45 minutes.',
    },
    {
      title: 'Instagram OCR & Alt-Text Semantic Visual Scanner',
      category: 'ACCESSIBILITY & OCR AI',
      color: '#f97316',
      badge: 'HIDDEN SEO INJECTION',
      summary: 'Meta uses optical character recognition to read text in the image and index it for Explore search.',
      fullExplanation:
        'Instagram’s computer vision model reads every word in your typography overlay and graphic slides. When your typography matches search queries, your post appears in search results without needing hashtags. Always fill out the Instagram "Alt Text" field with natural language semantic keywords.',
      actionChecklist: [
        'Ensure English typography in the image is clean with high contrast (Plus Jakarta Sans / Inter Bold).',
        'In Instagram Advanced Settings: Paste the 8 semantic keywords into the Alt Text field.',
        'Include natural keyword phrasing in the first line of the caption.',
      ],
      algorithmMetric: 'Unlocks organic search traffic from Instagram Explore search bar.',
    },
    {
      title: 'The 14-Day Recycled Snippet Remixing Strategy',
      category: 'EVERGREEN SYNDICATION',
      color: '#e11d48',
      badge: 'ASSET MULTIPLIER',
      summary: 'Remix your top 10% performing hooks after 14 days with an alternate visual and flipped audio drop.',
      fullExplanation:
        'Instagram’s algorithm operates on a 14-day recency window. A hook that blew up to 50k views can be re-published 2 weeks later with a fresh color grade and alternative sound track. The duplicate content detector looks at hash fingerprints; shifting the audio pitch and background palette bypasses detection completely.',
      actionChecklist: [
        'Identify your top-performing post from the Admin Insights Ledger.',
        'Change the color grading LUT (e.g. from cyan teal to warm amber).',
        'Use the alternate remix hook provided in the AlgoGhost prompt blueprint.',
      ],
      algorithmMetric: 'Doubles content output with guaranteed viral benchmark retention.',
    },
    {
      title: 'The 1% Trending Audio Attribution Hack',
      category: 'AUDIO INDEXING',
      color: '#06b6d4',
      badge: 'VIRAL AUDIO HACK',
      summary: 'Attach an explosive trending audio to your Reel, but set its volume slider to 1% and your custom sound to 100%.',
      fullExplanation:
        'Instagram algorithm aggregates reels under audio pages with trending up-arrows ↗️. By attaching the trending sound in the Instagram editor, dragging the trending audio volume to 1%, and keeping your original voiceover / copyright-free music at 100%, your Reel gets indexed in the trending audio feed without compromising your signature audio design.',
      actionChecklist: [
        'Before posting, tap Audio -> Search trending audio from the Trend Scout tab.',
        'Tap Volume settings: set trending audio track to 1% or 2%.',
        'Set your camera/original audio track to 100%.',
      ],
      algorithmMetric: 'Delivers 25-40% supplementary views from people browsing the audio page.',
    },
    {
      title: 'The Infinite Seamless Loop Formula (>100% Watch-Time)',
      category: 'RETENTION MULTIPLIER',
      color: '#8b5cf6',
      badge: 'WATCH-TIME OVERFLOW',
      summary: 'Match the sentence structure so the final word leads grammatically into the first frame hook.',
      fullExplanation:
        'Watch-time percentage is the #1 ranking factor for Reels Explore feed. If a user watches a 7-second reel twice, their completion rate is 200%. Craft your script so the ending sentence connects seamlessly into the opening sentence without a pause, creating an optical and audio loop that re-engages viewers before they realize the clip restarted.',
      actionChecklist: [
        'End the video on a dependent clause that completes with the first line.',
        'Match the background color and subject framing between frame 0:00 and the final frame.',
        'Avoid trailing fade-to-black cuts at all costs.',
      ],
      algorithmMetric: 'Achieves >120% average watch-time, triggering automatic top-tier Explore syndication.',
    },
    {
      title: 'The Story Sticker Poll Bridge Hack',
      category: 'CROSS-SURFACE ACCELERATION',
      color: '#f59e0b',
      badge: 'VELOCITY TRIGGER',
      summary: 'Share your new Reel to your Story 12 minutes after posting with an interactive 2-option poll covering the central debate.',
      fullExplanation:
        'Instagram values cross-surface interactions. When someone taps a Story sticker on a post share, Instagram interprets that as ultra-high user affinity. This activity spike within the first hour gives your Reel an immediate push to the broader algorithmic feed.',
      actionChecklist: [
        'Publish the Reel to your profile feed.',
        'Wait 10-15 minutes, then tap Share to Story.',
        'Add a high-contrast Poll Sticker: "Agree or Disagree?" or "A or B?".',
        'Place the sticker directly above the "Watch Reel" tap target.',
      ],
      algorithmMetric: 'Generates early interaction signals that reduce the time to Explore from 4 hours to 35 minutes.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 z-10 relative">
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to AI Prompt Review</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
          <span className="text-neutral-500">STEP 4 OF 4</span>
          <span aria-hidden="true">·</span>
          <span className="text-rose-400 font-semibold">ALGORITHM_EXPLOITS_MASTERCLASS</span>
        </div>
      </div>

      {/* Main Banner: Algorithm Exploits Checklist */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-rose-400 font-semibold">10_PROVEN_GROWTH_EXPLOITS</span>
              <span aria-hidden="true">·</span>
              <span>Account: {currentAccount.handle}</span>
            </div>

            <h2 className="text-2xl font-bold text-neutral-100 tracking-tight">
              Master Instagram Explore Algorithm Hacks
            </h2>

            <p className="text-xs text-neutral-300 max-w-2xl leading-relaxed pt-1">
              Top creators don't rely on luck. These 10 mathematical and behavioral hacks trigger Instagram’s explore recommendation algorithm by maximizing Dwell Time, Save-Rate, and DM sharing velocity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            <button
              onClick={handlePublishClick}
              disabled={published}
              className={`px-4 py-2.5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                published
                  ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/50'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-neutral-950 shadow-lg'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{published ? 'Logged to Streak! 🔥' : `Mark Published on ${currentAccount.handle}`}</span>
            </button>

            <button
              onClick={onOpenAdminPanel}
              className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-200 text-xs font-semibold rounded-xl border border-neutral-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Admin Hub & OCR</span>
            </button>
          </div>
        </div>
      </div>

      {/* 10 Master Hacks Interactive Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {masterHacks.map((hack, idx) => {
          const isExpanded = selectedHackIdx === idx;

          return (
            <div
              key={idx}
              className={`bg-neutral-900/60 border rounded-2xl p-5 space-y-3 transition-all cursor-pointer ${
                isExpanded
                  ? 'border-neutral-600 bg-neutral-900 shadow-xl'
                  : 'border-neutral-800/80 hover:border-neutral-700'
              }`}
              onClick={() => setSelectedHackIdx(isExpanded ? null : idx)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded font-bold"
                    style={{ backgroundColor: `${hack.color}20`, color: hack.color }}
                  >
                    {hack.badge}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">{hack.category}</span>
                </div>
                <span className="text-xs font-mono text-neutral-500">HACK 0{idx + 1}</span>
              </div>

              <h4 className="text-sm font-bold text-neutral-100 flex items-center justify-between">
                <span>{hack.title}</span>
                <span className="text-xs text-neutral-500 font-mono">{isExpanded ? '▲' : '▼'}</span>
              </h4>

              <p className="text-xs text-neutral-300 leading-relaxed">
                {hack.summary}
              </p>

              {/* Expanded In-Depth Strategy */}
              {isExpanded && (
                <div className="pt-3 border-t border-neutral-850 space-y-3">
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {hack.fullExplanation}
                  </p>

                  <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-850 space-y-1.5">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">
                      ACTIONABLE EXECUTION STEPS:
                    </span>
                    {hack.actionChecklist.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-1.5 text-xs text-neutral-300">
                        <span className="text-rose-400 font-bold">·</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="text-[11px] font-mono text-emerald-400 pt-1">
                    ⚡ {hack.algorithmMetric}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 4 Dedicated Accounts Multi-Growth Dashboard */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-neutral-100">
                Your 4 Dedicated Channel Growth Engines
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              AlgoGhost keeps all your accounts distinct with their unique voice signatures, posts count, and streak.
            </p>
          </div>

          <button
            onClick={onStartNewPost}
            className="px-5 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-100 font-bold text-xs rounded-xl border border-neutral-700 flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
          >
            <span>Create Next Post for Another Channel</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Accounts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {accounts.map((acc) => {
            const isCurrent = acc.id === currentAccount.id;
            return (
              <div
                key={acc.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-neutral-900 border-neutral-600 shadow-xl'
                    : 'bg-neutral-950/70 border-neutral-850 hover:border-neutral-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: acc.themeColor }}
                    />
                    {isCurrent ? (
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-900">
                        ACTIVE
                      </span>
                    ) : (
                      <button
                        onClick={() => onSwitchAccount(acc)}
                        className="text-[11px] text-neutral-400 hover:text-neutral-200 cursor-pointer font-mono"
                      >
                        Switch ➔
                      </button>
                    )}
                  </div>

                  <h5 className="text-xs font-bold text-neutral-100 truncate">{acc.handle}</h5>
                  <p className="text-[11px] text-neutral-400 truncate mt-0.5">{acc.name}</p>

                  <div className="mt-3 pt-3 border-t border-neutral-850 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-neutral-500 font-mono block">FOLLOWERS</span>
                      <span className="font-bold font-mono text-neutral-200">
                        {acc.followers.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 font-mono block">STREAK</span>
                      <span className="font-bold font-mono text-amber-400">
                        {acc.streak} days 🔥
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2 text-[10px] text-neutral-400 truncate font-mono">
                  {acc.signatureSignoff}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
