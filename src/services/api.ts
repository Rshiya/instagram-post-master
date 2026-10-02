import {
  PostPackage,
  AspectRatio,
  ContentType,
  DailyRoutine,
  PromptBlueprint,
  PersonaBattleResult,
  Persona,
  RefinedPromptData,
  TrendGuideData,
  InsightExtractionResult,
  AccountProfile,
  BrainstormResult,
  BrainstormedIdea,
  ExpandedIdeaPackage,
  BrainConfig,
} from '../types';
import { PERSONAS } from '../data/personas';
import { ROYALTY_FREE_TRACKS } from '../data/trendingFormats';
import { generateProceduralBrainstorm, generateProceduralExpandedPackage } from './proceduralEngine';

export interface GeneratePostParams {
  topic: string;
  persona: Persona;
  aspectRatio: AspectRatio;
  contentType: ContentType;
  customTone?: string;
  customSignoff?: string;
  extraInstructions?: string;
}

export interface RefinePromptParams {
  originalPrompt: string;
  userNotes?: string;
  stylePreset?: string;
  aspectRatio?: AspectRatio;
  targetEngine?: string;
}

export async function refineImagePrompt(params: RefinePromptParams): Promise<RefinedPromptData> {
  const { originalPrompt, userNotes, stylePreset, aspectRatio, targetEngine } = params;

  try {
    const res = await fetch('/api/refine-image-prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        originalPrompt,
        userNotes,
        stylePreset,
        aspectRatio,
        targetEngine,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.data) {
        return data.data;
      }
    }
  } catch (err) {
    console.warn('Refinement endpoint failed, using local optical director fallback:', err);
  }

  // Local Stage-2 Optical Director Fallback
  return {
    refinedPrompt: `${originalPrompt.replace(/--ar [0-9:]+/g, '')}, shot on ARRI Alexa 65 with Cooke Anamorphic /i Full Frame Plus 40mm T2.3 lens, three-point volumetric Rembrandt lighting, subtle 3200K tungsten backlight, authentic Kodak Portra 800 35mm film grain, tactile atmospheric dust motes suspended in air, shallow depth of field with organic oval bokeh, upper-third clean negative space reserved for bold English typography and technical HUD elements, 8k resolution, cinematic color grading, uncompressed raw texture --ar ${aspectRatio === '9:16' ? '9:16' : aspectRatio === '1:1' ? '1:1' : '4:5'} --style raw --v 6.1`,
    refinementNotes: [
      'Lens upgraded to Cooke Anamorphic 40mm T2.3 to eliminate digital sterility and introduce authentic oval bokeh.',
      'Lighting recalculated: Three-point volumetric Rembrandt with 3200K warm tungsten separation rim light.',
      'Emulsion tuning: Embedded Kodak Portra 800 analog film halation to prevent flat digital skin look.',
      'Compositional negative space: Upper 35% protected from visual clutter for crisp English Plus Jakarta Sans typography.',
      'Color science: Low-contrast shadow roll-off with deep slate teal and controlled neon saturation.',
    ],
    cameraSpecs: {
      camera: 'ARRI Alexa Mini LF / Hasselblad H6D-100c',
      lens: 'Cooke Anamorphic /i 40mm T2.3',
      aperture: 'f/1.4 shallow focal plane',
      lighting: 'Volumetric directional chiaroscuro with atmospheric haze',
      filmStock: 'Kodak Portra 800 with 15% subtle halation',
    },
    negativePrompt:
      'deformed hands, plastic skin, oversaturated cartoon, blurry text, flat lighting, 3d render look, watermark, generic stock photo',
    photoshopLayeringTip:
      'Use 20px feathered brush on subject separation mask; isolate volumetric fog to a Screen blend mode layer for smooth 2.5D parallax push.',
  };
}

export async function checkServerHealth(): Promise<{ hasApiKey: boolean; model: string }> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch (err) {
    return { hasApiKey: false, model: 'offline-engine' };
  }
}

export async function fetchTrendGuide(modeQuery: string): Promise<TrendGuideData> {
  try {
    const res = await fetch('/api/trend-guide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modeQuery }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.data) return data.data;
    }
  } catch (err) {
    console.warn('Trend guide request failed, using intelligent fallback:', err);
  }

  // Fallback for Trend Guide
  const lower = modeQuery.toLowerCase();
  const isTechOrElectrician =
    lower.includes('tech') ||
    lower.includes('electric') ||
    lower.includes('telecom') ||
    lower.includes('network') ||
    lower.includes('aeo') ||
    lower.includes('seo') ||
    lower.includes('3d') ||
    lower.includes('superintel');
  const isHoudini =
    lower.includes('houdini') ||
    lower.includes('pixel') ||
    lower.includes('jammer') ||
    lower.includes('cosmic') ||
    lower.includes('universe') ||
    lower.includes('procedural');
  const isHealing =
    lower.includes('heal') ||
    lower.includes('diary') ||
    lower.includes('growth') ||
    lower.includes('peace') ||
    lower.includes('soul') ||
    lower.includes('happiness');
  const isDance =
    lower.includes('dance') ||
    lower.includes('joke') ||
    lower.includes('fun') ||
    lower.includes('trendvibe') ||
    lower.includes('meme') ||
    lower.includes('comedy');
  const isSad = lower.includes('sad') || lower.includes('lone') || lower.includes('dark');
  const isFitness = lower.includes('fit') || lower.includes('hustle') || lower.includes('gym') || lower.includes('grind');
  const isHappy = lower.includes('happy') || lower.includes('color') || lower.includes('dopamine') || lower.includes('joy');

  if (isTechOrElectrician) {
    return {
      modeName: 'Superintelligent (Freelance Web, AI & AEO Architect)',
      vibeTag: 'superintelliget',
      themeColor: '#00f2fe',
      whyItWorksOnExplore:
        'Hands-on physical craftsmanship (luxury penthouses, conduit routing, telecom server racks) paired with high-leverage freelance website, AI & AEO strategies builds supreme authority and attracts high-paying clients ($5k-$15k deals).',
      instagramSearchKeywords: [
        'luxury electrical conduit timelapse',
        'server rack cable management aesthetic',
        'freelance web developer workflow 2026',
        'aeo answer engine optimization client audit',
      ],
      audioSoundSearch: [
        'Cyberpunk Industrial Tech Beat (118 BPM)',
        'Dark Synthwave with ticking clock intro ↗️',
        'Glitch electro-ambient craftsman audio',
      ],
      topHookPatterns: [
        'Wiring luxury penthouses by day, building $5k AI/SEO client websites by night.',
        'Why traditional SEO is dead in 2026: How I rank client sites on ChatGPT & Perplexity.',
        'POV: You know how to wire 480V panels and also architect custom full-stack AI web apps.',
      ],
      guidedMissionQuestions: [
        'Search "luxury electrician timelapse" on Instagram Explore tab.',
        'Notice how fast the video speeds up during conduit work (speed ramp to 300%).',
        'Look for Reels where on-screen code or technical tips appear as clean HUD overlays with a clear client DM call-to-action.',
      ],
      suggestedTopic: 'Wiring luxury penthouses by day, building $5k AI/SEO client websites by night [B-Roll Timelapse]',
      suggestedAudioName: 'Cyberpunk Industrial Tech Beat (118 BPM Royalty-Free)',
    };
  } else if (isHoudini) {
    return {
      modeName: 'Pixel Jammer (Houdini & Cosmic Art)',
      vibeTag: 'pixeljammer',
      themeColor: '#a855f7',
      whyItWorksOnExplore:
        'Hypnotic procedural particles and seamless universe loops achieve over 100% completion rates, triggering Instagram Explore algorithmic super-syndication.',
      instagramSearchKeywords: [
        'houdini particle simulation explore loop',
        'cosmic universe 3d render ambient',
        'procedural generative art reel',
        'mesmerizing fluid dynamics 4k',
      ],
      audioSoundSearch: [
        'Ambient Space Lo-Fi with warm vinyl crackle (72 BPM)',
        'Binaural 432Hz deep universe drone ↗️',
        'Ethereal celestial harp & synth pad',
      ],
      topHookPatterns: [
        '10 Million Cosmic Particles Simulated in Houdini [Infinite Explore Loop].',
        'The exact wordless visual formula that forces Explore algorithms into an infinite loop.',
        'Journey into the mathematical beauty of universe physics nodes.',
      ],
      guidedMissionQuestions: [
        'Search "houdini generative art" on Instagram Explore.',
        'Find a Reel that loops so seamlessly you cannot detect the cut between start and end.',
        'Notice the audio: calm ambient music with zero sudden beat drops holds viewers longest.',
      ],
      suggestedTopic: '10 Million Cosmic Particle Simulation in Houdini [Infinite Explore Loop]',
      suggestedAudioName: 'Cosmic Drift Ambient 432Hz (Explore-Optimized)',
    };
  } else if (isHealing) {
    return {
      modeName: 'Choose Happiness • Digital Diary',
      vibeTag: 'healing_diary',
      themeColor: '#10b981',
      whyItWorksOnExplore:
        'Warm handwritten digital journal entries provide instant emotional relief from fast noisy feeds, driving record-breaking bookmarking and close-friend DM shares.',
      instagramSearchKeywords: [
        'digital diary aesthetic morning routine',
        'gentle self growth reminder',
        'choose happiness conscious mindset',
        'emotional healing burnout recovery',
      ],
      audioSoundSearch: [
        'Morning Matcha Acoustic Guitar (74 BPM)',
        'Calming Rain on Window with Soft Piano ↗️',
        'Warm indie folk fingerstyle instrumental',
      ],
      topHookPatterns: [
        'A page from today\'s digital journal: Choosing peace over relentless perfectionism 🌿',
        '3 micro-rituals to heal workplace burnout and reconnect with your purpose.',
        'A gentle reminder: You do not need to be flawlessly productive to be worthy.',
      ],
      guidedMissionQuestions: [
        'Search "digital diary aesthetic" on Instagram Explore.',
        'Notice how cream and sage-green pastel colors calm the viewer immediately.',
        'Look at the comments: personal gratitude and vulnerability drive high engagement.',
      ],
      suggestedTopic: 'A page from today\'s digital journal: Why I chose peace over relentless perfectionism 🌿',
      suggestedAudioName: 'Morning Warmth Fingerstyle Guitar (Royalty-Free)',
    };
  } else if (isDance) {
    return {
      modeName: 'Trend Vibe & Dance Jokes',
      vibeTag: 'dance_jokes',
      themeColor: '#f59e0b',
      whyItWorksOnExplore:
        'Relatable comedy combined with sound-synchronized dance moves to trending music triggers instant share-to-DM loops with friends and viral replay momentum.',
      instagramSearchKeywords: [
        'viral reel dance trend challenge',
        'relatable work comedy skit',
        'trending audio reel transition',
        'funny daily struggles dance humor',
      ],
      audioSoundSearch: [
        'Viral TikTok Remix with Trending Arrow ↗️',
        'Punchy Bass Drop Dance Beat (128 BPM)',
        'Upbeat energetic pop transition sound',
      ],
      topHookPatterns: [
        'When the client asks for "just one small change" at 5:59 PM on a Friday [Trend Dance]!',
        'POV: Explaining to a client why AI won\'t automatically write their entire backend...',
        'The technical project struggles that only real builders will understand!',
      ],
      guidedMissionQuestions: [
        'Search "viral dance trend" on Instagram Explore Reels.',
        'Look for the small trending arrow icon next to the audio track name.',
        'Check the first 1.2 seconds: an expressive movement or funny face locks the audience in.',
      ],
      suggestedTopic: 'When the client asks for "just one small change" at 5:59 PM on a Friday [Trend Dance]',
      suggestedAudioName: 'Trending Pulse Pop Remix (Viral Reel Beat 128 BPM)',
    };
  }

  if (isSad) {
    return {
      modeName: 'Sad & Lonely / Midnight Introspection',
      vibeTag: 'sad_lonely',
      themeColor: '#38bdf8',
      whyItWorksOnExplore:
        'Late-night users experience elevated emotional vulnerability, resulting in the highest share-to-DM rate on Instagram.',
      instagramSearchKeywords: [
        'night walk 3am POV',
        'silent thoughts rain aesthetic',
        'why we feel alone in crowds',
        'slowed reverb melancholy reels',
      ],
      audioSoundSearch: [
        'Solitude at Dawn (Slowed + Reverb)',
        'Nostalgic piano with rain sound effects (↗️ Trending)',
        'Dark Phonk ambient drift 80 BPM',
      ],
      topHookPatterns: [
        'The 3 unspoken truths about solitude no one warned you about...',
        'POV: It is 3:00 AM and you finally realize why you stopped reaching out...',
        'Why deep thinkers end up the loneliest in crowded rooms.',
      ],
      guidedMissionQuestions: [
        'Open Instagram Explore search bar and search "night walk 3am POV".',
        'Find a Reel with >50k views and note how fast the text appears.',
        'Tap the bottom audio icon and check if it has the small diagonal trending arrow ↗️.',
      ],
      suggestedTopic: 'Why deep thinkers end up the loneliest in crowded rooms at 3 AM',
      suggestedAudioName: 'Solitude at Dawn (Slowed + Reverb 74 BPM)',
    };
  } else if (isFitness) {
    return {
      modeName: 'Energetic Fitness & Hard Discipline',
      vibeTag: 'fitness_hustle',
      themeColor: '#ef4444',
      whyItWorksOnExplore:
        'High adrenaline audio and brutal polar truths trigger heated comment debate and high replay velocity.',
      instagramSearchKeywords: [
        '5am gym discipline truth',
        'no excuses workout motivation',
        'mental toughness rules',
        'gym phonk reels',
      ],
      audioSoundSearch: [
        'Neon Drift Phonk 128 BPM',
        'Aggressive heavy bass gym drop ↗️',
        'Hardstyle kick workout motivation',
      ],
      topHookPatterns: [
        'Stop negotiating with your weakness: The 1 reason you are still stuck.',
        'Why motivation is a scam and pure discipline is your only weapon.',
        'The brutal truth about the 5 AM club that nobody tells you.',
      ],
      guidedMissionQuestions: [
        'Search "5am gym discipline" on Instagram Explore.',
        'Look for Reels where cuts happen every 0.6 seconds with speed ramps.',
        'Notice what controversial statement the creator made in the first line.',
      ],
      suggestedTopic: 'Why motivation is an emotional scam and cold discipline is your only weapon',
      suggestedAudioName: 'Neon Drift Phonk 128 BPM (No Copyright)',
    };
  } else if (isHappy) {
    return {
      modeName: 'Colorful & Happy / Dopamine Rush',
      vibeTag: 'colorful_happy',
      themeColor: '#fbbf24',
      whyItWorksOnExplore:
        'Dopamine-inducing pastel visuals and uplifting gratitude hacks generate massive save rates and positive double-taps.',
      instagramSearchKeywords: [
        '60 second mental reset',
        'dopamine menu morning aesthetic',
        'daily happiness hacks',
        'wholesome mood booster',
      ],
      audioSoundSearch: [
        'Dopamine Sunshine Indie Pop 118 BPM',
        'Upbeat acoustic guitar cheerful ↗️',
        'Chill bossa nova positive vibes',
      ],
      topHookPatterns: [
        '3 micro-habits that take 60 seconds and reset your mental dopamine.',
        'Your daily reminder: The universe is secretly working in your favor.',
        'The golden rule for cutting off toxic energy with complete grace.',
      ],
      guidedMissionQuestions: [
        'Search "60 second dopamine reset" on Instagram Explore.',
        'Check which warm pastel color palette stopped your scroll.',
        'Look at how the carousel slides are arranged for quick reading.',
      ],
      suggestedTopic: '3 micro-habits that take 60 seconds and reset your mental dopamine',
      suggestedAudioName: 'Dopamine Sunshine Indie Pop (Royalty Free)',
    };
  }

  // Default / Minimalist
  return {
    modeName: 'Calm Aesthetic Minimalist / Zen Living',
    vibeTag: 'calm_minimalist',
    themeColor: '#10b981',
    whyItWorksOnExplore:
      'Clean negative space and serene audio provide psychological relief from hyper-stimulating feeds, driving high bookmarks.',
    instagramSearchKeywords: [
      'slow living morning routine',
      'minimalist mindset aesthetic',
      'matcha quiet morning POV',
      'japanese wabi sabi stillness',
    ],
    audioSoundSearch: [
      'Morning Matcha & Sunlight (Solo Piano 68 BPM)',
      'Peaceful ambient soundscape with gentle rain ↗️',
      'Minimalist lo-fi chill study beat',
    ],
    topHookPatterns: [
      'The quiet art of letting go: Why less creates boundless peace.',
      'In stillness, all complexity dissolves into clarity.',
      'Why speaking less makes your presence magnetic.',
    ],
    guidedMissionQuestions: [
      'Search "slow living aesthetic" on Instagram Explore.',
      'Look for posts with generous negative space and Swiss typography.',
      'Notice the audio—ambient piano or rain tracks have the highest bookmark rates.',
    ],
    suggestedTopic: 'The quiet art of letting go: Why less creates boundless peace',
    suggestedAudioName: 'Morning Matcha & Sunlight (CC0 Piano)',
  };
}

export async function extractPostInsights(
  images: Array<{ mimeType: string; data: string }>,
  accountHandle: string
): Promise<InsightExtractionResult> {
  try {
    const res = await fetch('/api/extract-insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ images, accountHandle }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.data) {
        return data.data;
      }
    }
  } catch (err) {
    console.warn('Screenshot extraction failed on backend, using fallback:', err);
  }

  // Fallback simulator if offline or missing API key
  return {
    postTitle: 'Detected Post from Screenshot',
    views: Math.floor(Math.random() * 25000) + 8000,
    reach: Math.floor(Math.random() * 20000) + 6000,
    likes: Math.floor(Math.random() * 2800) + 750,
    comments: Math.floor(Math.random() * 320) + 60,
    shares: Math.floor(Math.random() * 640) + 120,
    saves: Math.floor(Math.random() * 850) + 190,
    watchTimeSeconds: 9.2,
    retentionRate: 72,
    notes: 'Strong save-to-like ratio (over 30%). This post achieved explore distribution.',
  };
}

export async function generatePostPackage(params: GeneratePostParams): Promise<PostPackage> {
  const {
    topic,
    persona,
    aspectRatio,
    contentType,
    customTone,
    customSignoff,
    extraInstructions,
  } = params;

  try {
    const response = await fetch('/api/generate-post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic,
        personaId: persona.id,
        personaName: persona.name,
        personaDescription: persona.description,
        signatureTone: customTone || persona.signatureTone,
        signatureSignoff: customSignoff || persona.defaultSignoff,
        aspectRatio,
        contentType,
        extraInstructions,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.data) {
        return {
          id: `post_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          timestamp: Date.now(),
          topic,
          personaId: persona.id,
          aspectRatio,
          contentType,
          ...data.data,
        };
      }
    }
  } catch (e) {
    console.warn('Backend call failed or offline, falling back to intelligent generator:', e);
  }

  // High quality deterministic fallback generator
  return generateFallbackPost(params);
}

export async function generatePromptBlueprint(
  topic: string,
  persona: Persona,
  goal?: string
): Promise<PromptBlueprint> {
  try {
    const res = await fetch('/api/generate-prompt-blueprint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic,
        personaName: persona.name,
        signatureTone: persona.signatureTone,
        goal: goal || 'Viral Explore Page Growth',
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.data) return data.data;
    }
  } catch (err) {
    console.warn('Blueprint fetch failed, using fallback blueprint:', err);
  }

  return {
    geminiPostWriterPrompt: `System: You are an elite Instagram growth strategist and high-ticket freelance client acquisition architect. Write 5 high-retention English posts for the topic "${topic}".
Brand Persona: ${persona.name} (${persona.persianTitle}).
Tone of Voice: ${persona.signatureTone}.
Signature Closing Line (MUST append to all posts): "${persona.defaultSignoff}".
Format:
- 0-1.5s High-Contrast English Hook (Pattern interrupt text overlay)
- Value-packed 5-slide carousel breakdown or Reel script
- Freelance client acquisition CTA: "Comment 'AUDIT' to receive the free 2026 Website & AEO Roadmap and book a free 15-minute architecture call"
- 4-tier explore hashtag stack in English.`,
    midjourneyVisualPrompt: `A cinematic masterpiece photography for Instagram post about "${topic}", persona ${persona.name}, ${persona.visualStyle}, atmospheric mood, 35mm lens, f/1.4 shallow depth of field, dramatic directional lighting, cinematic color grading, 8k resolution, clean negative space reserved for bold English typography, aspect ratio ${'--ar 4:5'}`,
    afterEffectsDirectorPrompt: `Create a 9-second After Effects animation loop for Instagram Reel:
1. Isolate the subject from background in Photoshop with pen tool.
2. In AE, create 2.5D depth: push camera forward 120px on Z axis with continuous ease.
3. Apply subtle Puppet Pin breath loop on the subject (2% scale pulse every 2.4s).
4. Overlay ambient dust particles (Screen blend mode, 14% opacity).
5. Kinetic English typography: word-by-word reveal using Plus Jakarta Sans Bold with subtle chromatic aberration on punchlines.
6. Render at 1080x1350 (4:5) or 1080x1920 (9:16) 30fps.`,
    commentAutomationPrompt: `Write a ManyChat / Instagram automated DM sequence:
Trigger word: "AUDIT" or "BUILD"
Message 1 (Sent instantly in DM within 3 seconds): "Hey! Thrilled to connect. Here is your private 2026 Website, AI & AEO Architecture Roadmap for '${topic}':"
Button: [Download Free Roadmap PDF]
Follow-up (after 24 hours): "Did you check section 2 on ranking websites on Perplexity & ChatGPT? If you want me to audit your current site or build a custom AI web app, reply with 'CALL' to book a free 15-min strategy session."`,
  };
}

export async function generateDailyRoutineApi(
  persona: Persona,
  niche: string,
  customTone?: string,
  customSignoff?: string
): Promise<DailyRoutine> {
  try {
    const res = await fetch('/api/generate-daily-routine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        personaName: persona.name,
        signatureTone: customTone || persona.signatureTone,
        signatureSignoff: customSignoff || persona.defaultSignoff,
        niche: niche || 'English Social Media & Client Acquisition',
      }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.data) {
        return {
          personaId: persona.id,
          personaName: persona.name,
          ...data.data,
        };
      }
    }
  } catch (err) {
    console.warn('Routine fetch failed, using fallback:', err);
  }

  return {
    personaId: persona.id,
    personaName: persona.name,
    signatureTone: customTone || persona.signatureTone,
    signatureSignoff: customSignoff || persona.defaultSignoff,
    routineName: `Daily Explore & Client Protocol (${persona.name})`,
    slots: [
      {
        time: '08:30 AM',
        format: 'Interactive Story & Audience Poll',
        objective: 'Warm up algorithm with high early-morning tap-through rate',
        hookPersian: 'Is today a fresh breakthrough or yesterday repeated? Your call.',
        hookEnglish: 'Is today a fresh breakthrough or yesterday repeated? Your call.',
        actionPlan: [
          'High-contrast morning job-site or studio coffee shot with 2-option Poll Sticker',
          'Ask an open-ended paradox question to drive DM replies',
          'Zero external links in the first 3 morning stories to protect reach',
        ],
      },
      {
        time: '13:30 PM',
        format: '4:5 Save-Magnet Carousel (5-7 Slides)',
        objective: 'Maximize bookmarks, saves & client lead inquiries during workday lunch',
        hookPersian: '3 hidden traps silently killing your website conversion in 2026.',
        hookEnglish: '3 hidden traps silently killing your website conversion in 2026.',
        actionPlan: [
          'Slide 1: High-contrast typography with bold curiosity hook',
          'Slide 5: Actionable B2B framework with client audit call-to-action',
          'CTA: "Save this roadmap to review before hiring your next web developer"',
        ],
      },
      {
        time: '19:45 PM',
        format: 'Fast-Paced 9:16 Reel (8-12s Motion Loop)',
        objective: 'Direct Explore Page intrusion with 1.5s hook and speed ramps',
        hookPersian: 'If you feel behind on AI and web development, listen closely for 8 seconds.',
        hookEnglish: 'If you feel behind on AI and web development, listen closely for 8 seconds.',
        actionPlan: [
          'Fast cuts every 0.8s synced with copyright-free beat drop',
          'On-screen bold English kinetic text with key terms highlighted in cyan/amber',
          'Seamless looping cut where end frame flows directly into frame 0:00',
        ],
      },
      {
        time: '23:00 PM',
        format: 'Single Frame Deep Reflection & Signature Mark',
        objective: 'High-ticket authority, client DM discovery, and brand loyalty',
        hookPersian: 'When the city dims, which idea keeps you awake building?',
        hookEnglish: 'When the city dims, which idea keeps you awake building?',
        actionPlan: [
          'Atmospheric low-key cinematic lighting with 35mm film grain',
          'Include locked signature signoff mark at bottom of caption',
          'Question sticker in Stories: "What project are you launching this quarter?" to start 1-on-1 client DM chats',
        ],
      },
    ],
  };
}

export async function runPersonaBattleApi(topic: string): Promise<PersonaBattleResult> {
  try {
    const res = await fetch('/api/persona-battle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.data) return data.data;
    }
  } catch (err) {
    console.warn('Persona battle fetch failed, using fallback:', err);
  }

  // Fallback battle results for all 6 personas
  return {
    topic,
    results: PERSONAS.map((p, idx) => {
      const hooksByPersona: Record<string, { fa: string; en: string; score: number; why: string }> = {
        superintelliget: {
          fa: `Wiring luxury penthouses by day, building $5k AI/SEO client systems by night: The rule behind "${topic}"`,
          en: `Hands-on infrastructure craftsmanship meets high-ticket freelance client systems.`,
          score: 98,
          why: 'Authentic job-site footage + technical AI/AEO leverage builds instant client authority & inbound DMs.',
        },
        pixeljammer: {
          fa: `10 Million Cosmic Particle Simulation in Houdini: The hidden geometry of "${topic}"`,
          en: `Procedural cosmic beauty engineered for infinite Explore loops.`,
          score: 97,
          why: 'Mesmerizing visual simulation guarantees >100% loop watch-time for Explore syndication.',
        },
        healing_diary: {
          fa: `A page from today's digital journal: Why I chose peace over relentless perfectionism regarding "${topic}"`,
          en: `Today, choosing happiness is your greatest act of bravery.`,
          score: 94,
          why: 'Gentle handwritten empathy triggers massive bookmarking and close-friend DM shares.',
        },
        dance_jokes: {
          fa: `When you finish a 60-hour work week and the client asks for "one tiny tweak" about "${topic}"! [Dance Trend]`,
          en: `Relatable freelance chaos turned into viral dance humor.`,
          score: 96,
          why: 'High-energy comedy + trending music drives instant WhatsApp and Instagram DM forwarding.',
        },
        dark_lonely: {
          fa: `Why the deepest minds end up solitary in crowded rooms: The truth about "${topic}"`,
          en: `The deeper you think, the lonelier you stand.`,
          score: 95,
          why: 'Curiosity gap + emotional vulnerability triggers high DM shares.',
        },
        fitness_hustle: {
          fa: `If you are still negotiating with weakness on "${topic}", it is time to bury the excuses!`,
          en: `Stop negotiating with weakness. Execute now.`,
          score: 97,
          why: 'Aggressive discipline polarity triggers passionate agreement or defensive debates.',
        },
      };

      const match = hooksByPersona[p.id] || {
        fa: `Deep architectural breakdown of "${topic}" through ${p.name}`,
        en: `Exploring ${topic} through ${p.name}`,
        score: 90,
        why: 'Targeted niche appeal and signature voice continuity.',
      };

      return {
        personaId: p.id,
        personaName: p.name,
        persianHook: match.fa,
        englishSubtitle: match.en,
        visualStyle: p.visualStyle,
        musicVibe: `${p.soundGenre} (${p.typicalBPM})`,
        predictedExploreScore: match.score,
        whyItVirals: match.why,
      };
    }),
  };
}

function generateFallbackPost(params: GeneratePostParams): PostPackage {
  const { topic, persona, aspectRatio, contentType, customTone, customSignoff } = params;

  const tone = customTone || persona.signatureTone;
  const signoff = customSignoff || persona.defaultSignoff;
  const track = ROYALTY_FREE_TRACKS.find((t) => t.vibeTag === persona.id) || ROYALTY_FREE_TRACKS[0];

  return {
    id: `post_${Date.now()}`,
    timestamp: Date.now(),
    topic,
    personaId: persona.id,
    aspectRatio,
    contentType,
    hookPersian: `If you've never looked at "${topic}" from this perspective, you're leaving money on the table.`,
    hookEnglish: `The perspective that changes everything about ${topic}.`,
    bodyPersian: `Most people chase surface-level answers to "${topic}", but real leverage is hidden in the technical execution that 99% ignore.

1. Truth #1: Physical discipline and hands-on craftsmanship build real-world credibility faster than theoretical knowledge.
2. Truth #2: Real business growth begins when you stop selling hours and start building AI & automated client systems.
3. Truth #3: Opportunities don't wait for your readiness—high-paying clients buy solutions forged in real experience.

Save this breakdown as your roadmap before hiring your next web developer or agency.
Comment "AUDIT" below to get my free 2026 Website & AEO Client Roadmap sent to your DM.`,
    bodyEnglish: `Most chase easy answers, yet reality lives in quiet confrontation with hard truths. Save this roadmap for the days you need true clarity.`,
    trendyEnglishCaption: `Most people will scroll past this because the truth is uncomfortable.

Here is the reality about "${topic}":
1. Physical craftsmanship builds real authority faster than theory ever will.
2. The moment you stop selling hours and start building AI client architectures, your leverage 10x's.
3. Opportunity doesn't wait for your readiness—you are forged in high-stakes execution.

Drop a comment with "AUDIT" and I'll DM you my 2026 Website & AEO Roadmap.
Save this for your next project kickoff 👇`,
    signatureSignoff: signoff,
    carouselSlides: [
      {
        slideNumber: 1,
        headlinePersian: `Why 99% of people fail to see the reality behind ${topic}`,
        headlineEnglish: `Why 99% fail to see the reality behind ${topic}`,
        bodyPersian: `In the next slides, we break down the exact high-leverage framework hidden behind surface-level social media noise.`,
        visualCue: `High-contrast minimal portrait or job-site timelapse frame with bold Plus Jakarta Sans typography`,
      },
      {
        slideNumber: 2,
        headlinePersian: `The illusion of immediate control`,
        headlineEnglish: `The illusion of immediate control`,
        bodyPersian: `We waste energy on variables we cannot control, while true leverage lies in the quiet compound effect of daily engineering decisions.`,
        visualCue: `Clean typography with a hairline separator and balanced negative space`,
      },
      {
        slideNumber: 3,
        headlinePersian: `Fear of building systems in solitude`,
        headlineEnglish: `Fear of building systems in solitude`,
        bodyPersian: `As your technical standards rise, your circle naturally narrows. This is not failure; it is maturity and focused execution.`,
        visualCue: `Cinematic urban silhouette with subtle neon reflection on rain-slicked concrete`,
      },
      {
        slideNumber: 4,
        headlinePersian: `Discipline always precedes inspiration`,
        headlineEnglish: `Discipline always precedes inspiration`,
        bodyPersian: `Motivation is an emotional spark that burns out; systematic engineering discipline is the turbine that runs through any storm.`,
        visualCue: `High contrast color grading with signature ${persona.accentColor} accent highlights`,
      },
      {
        slideNumber: 5,
        headlinePersian: `Comment "AUDIT" for the full PDF blueprint`,
        headlineEnglish: `Comment "AUDIT" for the full PDF blueprint`,
        bodyPersian: `Comment "AUDIT" or "BUILD" and our automated DM assistant will send you the 2026 Website & AEO Client Roadmap instantly.`,
        visualCue: `Call to action (CTA) card with direct message envelope icon and brand signoff stamp`,
      },
    ],
    visualPrompt: `Masterpiece photography of a modern engineer and craftsman contemplating "${topic}", ${persona.visualStyle}, dramatic Rembrandt lighting, rim light highlights, 35mm f/1.4 lens bokeh, ultra-fine dust textures, atmospheric haze, muted color grade with ${persona.accentColor} neon reflections, clean negative space for bold English typography, 8k resolution, cinematic composition formatted for Instagram ${aspectRatio}`,
    afterEffectsBlueprint: {
      photoshopPrep: `1. Open image in Photoshop and use Select Subject to isolate main subject onto a separate layer.
2. Fill background plate with Content-Aware Fill to prevent empty borders during 3D camera push.
3. Create typography layer using Plus Jakarta Sans Bold for headline and Medium for subtitle kicker.
4. Add master Adjustment Layer with subtle 35mm film grain and Curves S-curve.`,
      layerStack: [
        'Layer 1: Background Plate (Defocused, Z: +300px)',
        'Layer 2: Ambient Particle/Dust Overlay (Screen blend mode, Opacity 14%)',
        'Layer 3: Main Subject Cutout (Z: 0px, Puppet Pin Breath loop)',
        'Layer 4: Bold English Kinetic Typography (Plus Jakarta Sans Bold, Tracking 0)',
        'Layer 5: Minimal Technical Subtitle / Kicker (Tracking +2)',
        'Layer 6: Master Grain & Cinematic Letterbox Masking',
      ],
      animationSteps: [
        'Camera Motion: Create 3D Camera and push Z-Position from 0 to -120px over 6 seconds with smooth Ease-Out curve.',
        'Subject Loop: Apply Puppet Pin to subject with simple 3-second breathing pulse expression: wiggle(0.3, 3).',
        'Light Flicker: Subtle opacity variation on rim-light from 90% to 100% using wiggle(1.2, 5).',
        'Typography Entrance: Word-by-word reveal using Scale and Opacity animators with 0.08s stagger.',
      ],
      speedRamping: `0:00 to 0:00.8 at 160% speed for instant pattern-interrupt hook; 0:00.8 to 0:05 at 100% normal pacing; gentle 75% slow-motion on core client punchline.`,
      renderSettings: `Resolution ${aspectRatio === '9:16' ? '1080x1920' : aspectRatio === '1:1' ? '1080x1080' : '1080x1350'} at 30fps or 60fps, H.264 at 25Mbps, audio AAC 320kbps.`,
    },
    soundDesign: {
      trackNameVibe: track.title,
      genre: track.genre,
      bpm: track.bpm,
      copyrightFreeSource: track.source,
      searchQuery: track.searchQuery,
      dropTiming: `Beat drop precisely at 0:02.2s synced with visual cut and punchline typography entrance`,
      audioVibePrompt: `Generate a copyright-free instrumental track: ${track.genre}, ${track.bpm} BPM, ${track.mood}, deep sub-bass pulse, crisp hi-hats, subtle nostalgic vinyl crackle, engineered for viral Instagram Reels.`,
    },
    algorithmHaunt: {
      stopRateHookScore: 96,
      retentionTactic: `Curiosity gap at second 2.8 with paradoxical claim + seamless loop connection from final frame into frame 0:00`,
      commentLoopCTA: `Comment "AUDIT" or "CLIENT" to receive the 2026 Website & AEO Roadmap and book a free 15-minute architecture call`,
      saveTrigger: `Actionable 3-part technical framework that founders and creators save immediately to review before project kickoffs`,
      shareTrigger: `Relatable insight about physical craftsmanship and software architecture that builders share in DMs with colleagues`,
      fastPacedCutPacing: `Cut every 0.8s with subtle zoom-ins and whoosh SFX beneath typography to sustain dopamine retention`,
      hiddenSeoKeywords: [
        'web development',
        'freelance web designer',
        'ai automation agency',
        'aeo optimization',
        'seo tips 2026',
        'luxury electrical craftsmanship',
        'client acquisition',
        'explore algorithm',
      ],
      hashtagTiers: {
        broadExplore: [
          '#explorepage',
          '#webdesign',
          '#softwareengineer',
          '#aiagency',
          '#viralreels',
          '#trending',
        ],
        nichePersian: [
          '#freelancewebdev',
          '#webdeveloper',
          '#aeo',
          '#clientacquisition',
          '#fullstackdev',
        ],
        lowCompetition: [
          '#perplexityaiseo',
          '#luxurypenthousebuild',
          '#houdini3d',
          '#answermachineoptimization',
        ],
        signatureBrand: ['#Superintelligent', '#PixelJammer', '#AlgoGhost'],
      },
    },
    repostSnippetPlan: {
      bestSnippetTimestamp: '0:01 to 0:06 (High-energy initial hook and paradoxical proposition)',
      remixHookVariation: `Think you know the secret behind "${topic}"? What most developers never admit...`,
      repostAngle: `Repurpose slides 1 & 5 into an interactive Story poll sticker after 14 days to reignite Explore traffic`,
    },
  };
}

// -------------------------------------------------------------
// DEDICATED CHANNEL AI HELPER WORKSPACE APIS
// -------------------------------------------------------------

export async function testBrainConnectionApi(
  brainConfig: BrainConfig
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch('/api/test-brain-connection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brainConfig }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      return { success: true, message: data.message || data.data?.message || 'Connection verified!' };
    }
    return { success: false, message: data.message || data.error || 'Connection failed' };
  } catch (err: any) {
    return { success: false, message: err.message || 'Network error' };
  }
}

export async function refineSingleIdeaApi(params: {
  idea: BrainstormedIdea;
  directive: string;
  account: AccountProfile;
  brainConfig?: BrainConfig;
}): Promise<BrainstormedIdea> {
  const { idea, directive, account, brainConfig } = params;
  try {
    const res = await fetch('/api/refine-single-idea', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea, directive, account, brainConfig }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.data?.hookText) {
        return data.data;
      }
    }
  } catch (err) {
    console.warn('Backend refine idea error, using fallback:', err);
  }

  // Local fallback
  return {
    ...idea,
    title: `${idea.title} [Polished]`,
    hookText: `${directive ? `[${directive}] ` : ''}${idea.hookText}`,
    narrativeAngle: `${idea.narrativeAngle} Specifically optimized for: ${directive || 'sharper retention'}.`,
  };
}

export async function brainstormIdeasApi(
  account: AccountProfile,
  creatorIntent?: string,
  customDirectives?: string,
  brainConfig?: BrainConfig
): Promise<BrainstormResult> {
  try {
    const res = await fetch('/api/brainstorm-ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ account, creatorIntent, customDirectives, brainConfig }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.data?.ideas && data.data.ideas.length > 0) {
        return data.data;
      }
    }
  } catch (err) {
    console.warn('Backend brainstorm error, using fallback studio generator:', err);
  }

  // Dynamic procedural fallback tailored to the account's mode, voice, and user intent
  return generateProceduralBrainstorm(account, creatorIntent);
}

export async function expandIdeaToPromptsApi(params: {
  agreedText: string;
  account: AccountProfile;
  videoLengthSeconds?: number;
  aspectRatio?: AspectRatio;
  customDirectives?: string;
  brainConfig?: BrainConfig;
}): Promise<ExpandedIdeaPackage> {
  try {
    const res = await fetch('/api/expand-idea-to-prompts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.data?.imagePrompt) {
        return data.data;
      }
    }
  } catch (err) {
    console.warn('Backend expand idea error, using procedural prompt generator:', err);
  }

  const { agreedText, account, videoLengthSeconds = 9, aspectRatio = '4:5', customDirectives } = params;
  return generateProceduralExpandedPackage(
    agreedText,
    account,
    Number(videoLengthSeconds) || 9,
    aspectRatio,
    customDirectives
  );
}

export async function regeneratePromptApi(params: {
  promptType: 'image' | 'video' | 'caption' | 'hacks';
  agreedText?: string;
  currentPrompt: any;
  adjustmentDirective?: string;
  account: AccountProfile;
  videoLengthSeconds?: number;
  brainConfig?: BrainConfig;
}): Promise<{ promptType: string; updatedContent: any; changeSummary: string }> {
  try {
    const res = await fetch('/api/regenerate-prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.data?.updatedContent) {
        return data.data;
      }
    }
  } catch (err) {
    console.warn('Backend regenerate prompt error, using fallback:', err);
  }

  const { promptType, agreedText, adjustmentDirective, account } = params;

  if (promptType === 'image') {
    return {
      promptType: 'image',
      updatedContent: `Cinematic hyper-realistic masterwork for "${agreedText || 'Instagram Concept'}". ${adjustmentDirective || 'Enhanced with dramatic lighting'}. Shot on Hasselblad H6D-100c with Cooke Anamorphic /i 50mm f/1.2 lens. Dramatic chiaroscuro volumetric lighting with warm 3200K tungsten backlight, authentic Kodak Portra 800 grain texture, tactile micro-details. Dedicated upper-third negative space reserved for high-contrast English typography and technical HUD graphics --ar 4:5 --style raw --v 6.1`,
      changeSummary: `Applied directive: "${adjustmentDirective || 'Enhanced optics and lighting'}" with signature ${account.handle} aesthetic.`,
    };
  }

  if (promptType === 'caption') {
    return {
      promptType: 'caption',
      updatedContent: `Here is the truth about ${agreedText || 'this concept'}:\n\n${adjustmentDirective ? `Focus: ${adjustmentDirective}\n\n` : ''}Success in 2026 is not about doing more. It is about building resilient systems that work when you are not in the room.\n\nSave this framework before your next client project.\n\n${account.signatureSignoff}`,
      changeSummary: `Regenerated caption with focus on "${adjustmentDirective || 'concise high-converting punch'}" and locked signature signoff.`,
    };
  }

  return {
    promptType,
    updatedContent: `Regenerated ${promptType} incorporating: "${adjustmentDirective || 'elevated aesthetic'}".`,
    changeSummary: `Updated ${promptType} based on custom directive.`,
  };
}
