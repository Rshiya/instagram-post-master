import { AccountProfile, BrainstormResult, BrainstormedIdea, ExpandedIdeaPackage } from '../types';

// Helper to pick random items
function sample<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

// Procedural Idea Generator that tailors ideas deeply to the account's mode, voice, and user intent
export function generateProceduralBrainstorm(
  account: AccountProfile,
  creatorIntent?: string
): BrainstormResult {
  const intent = (creatorIntent || '').trim().toLowerCase();
  const handle = account.handle.toLowerCase();
  const isSuper = handle.includes('superintel') || account.mode.toLowerCase().includes('telecom') || account.mode.toLowerCase().includes('aeo');
  const isPixel = handle.includes('pixel') || account.mode.toLowerCase().includes('houdini');
  const isHeal = handle.includes('happy') || account.mode.toLowerCase().includes('healing');

  const timestamp = Date.now().toString(36).slice(-4);

  if (isSuper) {
    const rawIdeas: BrainstormedIdea[] = [
      {
        id: `super_${timestamp}_1`,
        title: intent ? `Telecom Precision x ${intent.slice(0, 32)}` : 'The 3D Website Architecture That Wins $12,000 Clients',
        hookText: 'Stop selling basic websites. Here is the exact 3D WebGL pipeline tech founders actually pay $15k for.',
        format: 'Reel (9s Motion Loop)',
        narrativeAngle: 'Telecom cabling discipline meets WebGL shader performance: showing how structural precision in code commands luxury consulting rates.',
        whyItWorks: 'Direct contrast between cheap commodity web dev and high-agency engineering authority triggers high bookmark rate and executive client DMs.',
        clientOrGrowthOutcome: 'Generates inbound founder DMs asking for portfolio audits and 3D site builds.',
        suggestedAudioQuery: 'Synthwave Dark Cyberpunk 128 BPM',
      },
      {
        id: `super_${timestamp}_2`,
        title: 'AEO (Answer Engine Optimization) vs Old SEO: The 2026 Shift',
        hookText: 'Google Search is dying. If your site isn’t indexed for Perplexity and Gemini Overviews, you’re invisible.',
        format: 'Carousel (5 Slides)',
        narrativeAngle: 'Break down how AI agents crawl semantic entity graphs instead of keyword stuffing. Present schema markup as a secret moat.',
        whyItWorks: 'High information asymmetry creates an instant save-rate explosion among technical entrepreneurs and founders.',
        clientOrGrowthOutcome: 'Establishes authority as an AI/AEO consultant; drives consultation bookings.',
        suggestedAudioQuery: 'Minimal Ambient Electronica Tech',
      },
      {
        id: `super_${timestamp}_3`,
        title: 'Luxury Rack Cable Management: Precision That Commands Respect',
        hookText: 'Most developers write messy code. Look at what happens when an engineer applies telecom wiring precision to software architecture.',
        format: 'Reel (9s Motion Loop)',
        narrativeAngle: 'Visual satisfaction of hyper-organized server racks transitioning into clean modular code architecture and 3D physics rendering.',
        whyItWorks: 'High sensory satisfaction (ASMR/symmetry) keeps retention above 85% on Explore, forcing Instagram to syndicate to broad feeds.',
        clientOrGrowthOutcome: 'Viral reach across hardware and software creator spheres.',
        suggestedAudioQuery: 'Industrial Tech Minimal Beat 120 BPM',
      },
      {
        id: `super_${timestamp}_4`,
        title: 'Building a Real-Time Three.js Spatial Experience in 48 Hours',
        hookText: 'They said WebGL is too heavy for mobile. Here is 60 FPS Three.js running on iOS without breaking a sweat.',
        format: 'Single Image (Detailed Study)',
        narrativeAngle: 'Deconstruct shader optimization, vertex buffers, and low-draw-call techniques for high-performance 3D sites.',
        whyItWorks: 'Addresses a ubiquitous developer objection with definitive proof, sparking debate in comments.',
        clientOrGrowthOutcome: 'Attracts senior software engineers and design agency directors.',
        suggestedAudioQuery: 'Atmospheric Deep Bass Drone',
      },
      {
        id: `super_${timestamp}_5`,
        title: 'The AI Agent Operating System: From Conduit to Autonomous Code',
        hookText: 'We don’t prompt AI like hobbyists. We architect autonomous toolchains that deploy full-stack apps.',
        format: 'Carousel (5 Slides)',
        narrativeAngle: 'A pragmatic blueprint showing how physical engineering rigor translates into robust multi-agent orchestration.',
        whyItWorks: 'Separates the creator from low-effort "AI slop" accounts, establishing elite craft credibility.',
        clientOrGrowthOutcome: 'Enterprise automation inquiries and high-ticket mastermind signups.',
        suggestedAudioQuery: 'Futuristic Glitch Hop Minimal',
      },
    ];

    return {
      channelAgentSummary: 'Specialized for Superintelligent: fusing master electrician and telecom cabling precision with 3D WebGL architecture, AEO search supremacy, and $15k client acquisition.',
      searchGuidance: {
        recommendedKeywords: [
          'threejs spatial website',
          'aeo answer engine optimization',
          'server rack cable management satisfaction',
          'ai engineering architecture',
        ],
        whatToLookFor: 'Look for ultra-clean symmetry, physical hardware meets digital UI transitions, and high-retention technical teardowns.',
      },
      ideas: shuffle(rawIdeas),
    };
  }

  if (isPixel) {
    const rawIdeas: BrainstormedIdea[] = [
      {
        id: `pixel_${timestamp}_1`,
        title: intent ? `Houdini Procedural ${intent.slice(0, 30)}` : 'Hypnotic Houdini Quantum Particle Sim (Infinite Loop)',
        hookText: 'Watch this particle collision until the color reverses. Your brain won’t let you scroll.',
        format: 'Reel (9s Motion Loop)',
        narrativeAngle: '2.5 million particle VEX solver simulating a fluid-solid phase transition with chromatic aberration.',
        whyItWorks: 'Perfect 9-second seamless loop forces average watch time over 140%, skyrocketing Explore ranking.',
        clientOrGrowthOutcome: 'Drives massive follower growth and motion design licensing inquiries.',
        suggestedAudioQuery: 'Lofi Ambient Cosmic Drone 85 BPM',
      },
      {
        id: `pixel_${timestamp}_2`,
        title: 'Bioluminescent Gyroscope: Shaders From Another Dimension',
        hookText: 'I spent 40 hours tweaking the Fresnel glass refraction on this torus sculpture.',
        format: 'Reel (9s Motion Loop)',
        narrativeAngle: 'Macro close-up of iridescent glass geometry with optical dispersion and dynamic caustics.',
        whyItWorks: 'Extreme visual luxury and hyper-realistic rendering trigger high Instagram saves.',
        clientOrGrowthOutcome: 'High save rate signals quality to the Explore curation system.',
        suggestedAudioQuery: 'Chillwave Floating Synthesizer',
      },
      {
        id: `pixel_${timestamp}_3`,
        title: 'Generative Mathematics: The Golden Ratio in Motion',
        hookText: 'This entire sculpture is generated by one mathematical formula.',
        format: 'Carousel (5 Slides)',
        narrativeAngle: 'Visual journey showing the mathematical formula transforming from 2D coordinates into a 3D volumetric sculpture.',
        whyItWorks: 'Combines intellectual curiosity with aesthetic bliss, driving high comment engagement.',
        clientOrGrowthOutcome: 'Attracts creative technologists, NFT collectors, and generative art curators.',
        suggestedAudioQuery: 'Neo-Classical Ambient Piano Loop',
      },
    ];

    return {
      channelAgentSummary: 'Specialized for PixelJammer: Hypnotic procedural particle simulations, Houdini VEX dynamics, and infinite loop watch-time magnets.',
      searchGuidance: {
        recommendedKeywords: ['houdini vellum simulation', 'procedural particles loop', 'redshift iridescent glass', 'generative math art'],
        whatToLookFor: 'Search for loop transitions where the last frame connects flawlessly to the first frame.',
      },
      ideas: rawIdeas,
    };
  }

  if (isHeal) {
    const rawIdeas: BrainstormedIdea[] = [
      {
        id: `heal_${timestamp}_1`,
        title: intent ? `Daily Journal: ${intent.slice(0, 30)}` : 'A Quiet Reminder for Anyone Carrying Too Much Weight',
        hookText: 'You don’t have to fix everything today. Just choose one gentle breath.',
        format: 'Single Image (Detailed Study)',
        narrativeAngle: 'Handwritten journal page on textured linen paper with warm ambient morning sunlight.',
        whyItWorks: 'Emotional resonance triggers spontaneous story reposts and private DM shares to friends.',
        clientOrGrowthOutcome: 'Drives deep community trust, newsletter subscribers, and wellness journal sales.',
        suggestedAudioQuery: 'Warm Acoustic Guitar Fingerpicking',
      },
      {
        id: `heal_${timestamp}_2`,
        title: 'The 3 Thoughts to Release Before Sleeping Tonight',
        hookText: 'Read this slowly before you close your eyes.',
        format: 'Carousel (5 Slides)',
        narrativeAngle: 'A 5-slide evening digital diary entry calming overthinking and celebrating quiet progress.',
        whyItWorks: 'High late-night dwell time and bookmarks for bedtime re-reading.',
        clientOrGrowthOutcome: 'High bookmark rate triggers explore syndication in personal development feeds.',
        suggestedAudioQuery: 'Soft Rain & Ambient Rhodes Piano',
      },
    ];

    return {
      channelAgentSummary: 'Specialized for Choose Happiness: Authentic digital journaling, gentle soul reminders, and high emotional DM share velocity.',
      searchGuidance: {
        recommendedKeywords: ['digital diary aesthetic', 'mindful morning reminder', 'gentle journal prompt', 'slow living inspiration'],
        whatToLookFor: 'Note soft warm lighting, handwritten fonts, and thoughtful line breaks that invite deep reading.',
      },
      ideas: rawIdeas,
    };
  }

  // Default / Comedy / Lifestyle channel
  const rawIdeas: BrainstormedIdea[] = [
    {
      id: `viral_${timestamp}_1`,
      title: intent ? `The Real Struggle: ${intent.slice(0, 30)}` : 'When the Client Wants a "Quick 5-Minute Change"',
      hookText: 'POV: They asked to change "just one little color" on a live 3D site.',
      format: 'Reel (9s Motion Loop)',
      narrativeAngle: 'Fast-paced comedic reaction video with audio drop and ironic freeze frame.',
      whyItWorks: 'Universal creator pain point sparks massive tag-a-friend comment loops.',
      clientOrGrowthOutcome: 'High comment count signals viral momentum to the Instagram recommendation engine.',
      suggestedAudioQuery: 'Trending Phonk Beat or Sarcastic Sitcom Laugh',
    },
    {
      id: `viral_${timestamp}_2`,
      title: 'Expectation vs Reality: Building an AI Agency in 2026',
      hookText: 'What Twitter thinks AI agencies do vs what we actually do all day.',
      format: 'Carousel (5 Slides)',
      narrativeAngle: 'Humorous contrast carousel debunking hype with relatable everyday founder realities.',
      whyItWorks: 'High share-to-DM ratio because viewers forward it to their co-founders and team groups.',
      clientOrGrowthOutcome: 'Massive organic reach and community affinity.',
      suggestedAudioQuery: 'Upbeat Funk Groove 115 BPM',
    },
  ];

  return {
    channelAgentSummary: `Custom tailored for ${account.handle}: High-momentum viral hooks, relatable humor, and rapid audio-synced engagement loops.`,
    searchGuidance: {
      recommendedKeywords: ['viral tech memes 2026', 'relatable developer struggles', 'trending reel transition sound'],
      whatToLookFor: 'Focus on high energy, punchy text overlays, and 0-second relatable facial expressions.',
    },
    ideas: rawIdeas,
  };
}

// Procedural prompt expansion when live LLM is offline or quota reached
export function generateProceduralExpandedPackage(
  agreedText: string,
  account: AccountProfile,
  videoLength: number = 9,
  aspectRatio: string = '4:5',
  customDirective?: string
): ExpandedIdeaPackage {
  const isSuper = account.handle.toLowerCase().includes('superintel') || account.mode.toLowerCase().includes('telecom');
  const signoff = account.signatureSignoff || 'From 3D websites to AI algorithms; we build the future.';

  const imagePrompt = isSuper
    ? `Architectural isometric master study of a high-tech telecom server rack fused with glowing 3D holographic wireframe nodes, Hasselblad H6D-100c medium format, HC 80mm f/2.8 lens, 1/125s, ISO 64. Matte obsidian metal finishes, precision routed cyan and rose fiber optic cabling with micro-LED indicators. Volumetric rim lighting, subtle cinematic atmospheric haze, extreme crisp fidelity on brushed aluminum and copper conduit. Clean negative space at the upper third composed specifically for bold editorial typography. Style: luxury industrial engineering meets high-end spatial computing. Aspect ratio: ${aspectRatio}.`
    : `Editorial visual study for "${agreedText.slice(0, 60)}". Cinematic lighting, 85mm prime lens, f/1.4 shallow depth of field, warm ambient color palette, ultra-clean negative space for typography, signature aesthetic of ${account.name}. Aspect ratio: ${aspectRatio}.`;

  const baseTags = (account.pinnedHashtags && account.pinnedHashtags.length > 0)
    ? [...account.pinnedHashtags]
    : [`#${account.handle.replace('@', '')}`, '#3dweb', '#explorepage', '#viralreels'];

  const seoSearchPrompt = `Analyze high-converting Instagram Explore content and Answer Engine queries for ${account.handle} (${account.name}). Target audience: "${account.targetAudience}". Topic: "${agreedText}". Identify 0.8s scroll-stopping visual hooks, top sound pairings, and exact search queries users type to find high-value content in this niche.`;

  const targetKeywords = isSuper
    ? ['3d web development threejs', 'aeo answer engine optimization', 'luxury electrical conduit timelapse', 'ai full stack architecture']
    : ['procedural particle loop', 'generative 3d animation', 'trending explore visual', 'creative coding reel'];

  return {
    agreedText,
    // Result 1: Prompt for searching for SEO & Trends (with organized tags workspace)
    seoTrendPrompt: {
      searchPrompt: seoSearchPrompt,
      targetKeywords,
      exploreGuidance: `Focus on 0.8s micro-transitions, high-contrast on-screen typography, and technical teardowns matching the voice: "${account.signatureVoice}".`,
      organizedTags: baseTags,
    },
    // Result 2: Prompt for image generation
    imagePrompt,
    imageDirectorNotes: 'Composed with luxury industrial lighting and deliberate negative space at the upper third for maximum readability of text overlays on mobile screens.',
    // Result 3: Prompt for thumbnail, caption, and info
    thumbnailCaptionInfo: {
      thumbnailPrompt: `Eye-level high-contrast cover art for "${agreedText.slice(0, 50)}". Bold minimalist typography overlay: "${agreedText.slice(0, 36)}". High visual hierarchy, 4:5 aspect ratio, clean negative space, signature tone of ${account.handle}.`,
      caption: `Most people treat web design and AI as hobbies.\n\nWe approach them with the structural precision of high-voltage telecom engineering.\n\n${agreedText}\n\nWhen every conduit is routed with intent, your digital presence doesn't just look pretty—it commands $10k+ enterprise attention.\n\nDrop a comment with "BLUEPRINT" and I'll send you our complete 3D & AI architecture framework.\n\n${signoff}`,
      postInfoNotes: `Recommended posting time: 11:30 AM or 7:15 PM local. Dwell time trigger: 0.8s visual contrast jump cut. CTA goal: Inbound DM consultations.`,
    },
    caption: `Most people treat web design and AI as hobbies.\n\nWe approach them with the structural precision of high-voltage telecom engineering.\n\n${agreedText}\n\nWhen every conduit is routed with intent, your digital presence doesn't just look pretty—it commands $10k+ enterprise attention.\n\nDrop a comment with "BLUEPRINT" and I'll send you our complete 3D & AI architecture framework.\n\n${signoff}`,
    // Result 4: JSON prompt for video generation
    videoBlueprint: {
      targetLengthSeconds: videoLength,
      timelineCuts: [
        {
          timeframe: '0:00 - 0:01.4s',
          scene: 'High-speed camera punch into metallic core with micro-vibrations and bold headline text overlay reveal.',
          speed: '160% Speed Ramp',
          camera: 'Dolly forward 45° with rack focus to focal text',
        },
        {
          timeframe: `0:01.4 - 0:0${Math.max(4, Math.floor(videoLength * 0.7))}s`,
          scene: 'Steady visual breakdown with subtle 2.5D parallax layer separation and breathing particle effect.',
          speed: '100% Normal Speed',
          camera: 'Slow orbiting pan right with steady tracking',
        },
        {
          timeframe: `0:0${Math.max(4, Math.floor(videoLength * 0.7))} - 0:0${videoLength}s`,
          scene: `Impact conclusion, final signature CTA reveal, and seamless color match back to frame 0 for infinite loop playback.`,
          speed: '70% Slow Motion',
          camera: 'Subtle pull-back easing into the loop entry vector',
        },
      ],
      afterEffectsRecipe: '1. Separate background, 3D object, and foreground text onto distinct 3D layers. 2. Apply CC Force Motion Blur (Shutter Angle: 180°). 3. Add subtle Turbulent Displace (Size: 20, Amount: 2) on loop. 4. Color grade with Kodak 2383 LUT at 35% opacity.',
      speedRampingCurve: '160% initial hook -> 100% steady value delivery -> 70% punchline slow-down -> Seamless loop jump',
      audioDropMarker: 'Bass drop at 0:01.4s synced with headline text expansion',
      renderSettings: `${aspectRatio === '9:16' ? '1080x1920' : '1080x1350'} H.264, 30fps, 28Mbps high bitrate, Rec.709`,
    },
    // Result 5: No copyright music type / idea matching the mood
    soundRecommendation: {
      musicType: isSuper ? 'Industrial Tech Cyberpunk / Dark Minimal Synth' : 'Atmospheric Lo-Fi / Ambient Electronic Pulse',
      trackMood: 'Deep cybernetic synthwave with punchy sub-bass drop and hypnotic rhythm',
      bpm: 124,
      searchQuery: 'Minimal Techno Cyberpunk 124 BPM royalty free',
      trendingAudioTrick: 'Import trending audio into Instagram Reel editor, set the original uploaded audio to 100% and trending audio to 1% to gain Explore algorithmic attribution without altering your custom sound.',
    },
    hacksAndTricks: [
      {
        name: 'The 3-Second Infinite Loop Lock',
        category: 'DWELL TIME',
        instruction: 'Match the exact lighting, particle density, and camera angle of frame 0 with the final frame. Mobile viewers loop the video 1.8x before realizing it ended.',
        whyItWorks: 'Instagram’s Explore algorithm prioritizes completion rate over total views. An average watch time > 120% signals viral value.',
      },
      {
        name: 'The Controversial First Comment Anchor',
        category: 'COMMENT VELOCITY',
        instruction: 'Post your first comment within 60 seconds of publishing: "Most agencies won’t admit this, but 90% of 3D sites have terrible mobile framerates unless you do this... Agree or disagree?"',
        whyItWorks: 'Immediate comments within the first 5 minutes activate the algorithmic velocity multiplier.',
      },
      {
        name: 'DM Automation Keyword Trigger',
        category: 'MANYCHAT / DM VELOCITY',
        instruction: 'Include "Comment BLUEPRINT for the raw project files" in both the on-screen graphic and caption line 6.',
        whyItWorks: 'Private DMs carry 4x the algorithmic weight of public likes in the 2026 Explore syndication formula.',
      },
    ],
    organizedHashtags: {
      broadExplore: ['#explorepage', '#techfounder', '#webdesign', '#creativecoding'],
      nicheIndustry: ['#threejs', '#webgl', '#houdiniart', '#telecomengineering', '#aeo'],
      lowCompetition: ['#3dwebsitearchitecture', '#aeooptimization', '#craftsmanengineer'],
      signatureBrand: [
        `#${account.handle.replace('@', '')}`,
        '#AlgoGhostStudio',
        '#SuperintelligentBuild',
      ],
    },
  };
}
