import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateProceduralBrainstorm, generateProceduralExpandedPackage } from './src/services/proceduralEngine';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

app.use(express.json({ limit: '50mb' }));

// Multi-Model Brain Configuration & Universal Dispatcher
export interface BrainConfig {
  provider?: 'gemini' | 'openai' | 'claude' | 'groq';
  model?: string;
  customApiKey?: string;
}

function parseJsonResponse(rawText: string): any {
  let cleaned = (rawText || '').trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  }
  try {
    return JSON.parse(cleaned);
  } catch (err1) {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const slice = cleaned.slice(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(slice);
      } catch (err2) {
        const sanitized = slice
          .replace(/,\s*([}\]])/g, '$1')
          .replace(/[\u201C\u201D]/g, '"');
        return JSON.parse(sanitized);
      }
    }
    throw err1;
  }
}

async function callAiBrain({
  config,
  prompt,
  systemInstruction,
}: {
  config?: BrainConfig;
  prompt: string;
  systemInstruction?: string;
}): Promise<string> {
  const provider = config?.provider || 'gemini';
  const customKey = config?.customApiKey?.trim();

  // 1. Groq (Ultra-Fast LPU Inference: Llama 3.3 70B, Llama 3.1 8B, Mixtral)
  if (provider === 'groq') {
    const key = customKey || process.env.GROQ_API_KEY;
    if (!key) {
      throw new Error(
        'Groq API Key is required. Please get a free API key at https://console.groq.com/keys and enter it in AI Brain settings.'
      );
    }
    const model = config?.model || 'llama-3.3-70b-versatile';
    const messages: any[] = [];
    if (systemInstruction) {
      messages.push({
        role: 'system',
        content: `${systemInstruction}\nYou MUST return a valid JSON object only.`,
      });
    }
    messages.push({ role: 'user', content: prompt });

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        messages,
        response_format: { type: 'json_object' },
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `Groq request failed (HTTP ${res.status})`);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || '{}';
  }

  // 2. OpenAI / ChatGPT
  if (provider === 'openai') {
    const key = customKey || process.env.OPENAI_API_KEY;
    if (!key) {
      throw new Error('OpenAI API Key is required. Please add your key in the AI Brain settings.');
    }
    const model = config?.model || 'gpt-4o';
    const messages: any[] = [];
    if (systemInstruction) {
      messages.push({ role: 'system', content: systemInstruction });
    }
    messages.push({ role: 'user', content: prompt });

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        messages,
        response_format: { type: 'json_object' },
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `OpenAI request failed (HTTP ${res.status})`);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || '{}';
  }

  // 2. Anthropic Claude
  if (provider === 'claude') {
    const key = customKey || process.env.ANTHROPIC_API_KEY;
    if (!key) {
      throw new Error('Anthropic Claude API Key is required. Please add your key in the AI Brain settings.');
    }
    const model = config?.model || 'claude-3-7-sonnet-20250219';
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: 4096,
        system: systemInstruction
          ? `${systemInstruction}\nYou MUST return raw valid JSON only.`
          : 'You are an elite Instagram growth architect. Return raw valid JSON only.',
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `Claude request failed (HTTP ${res.status})`);
    }

    const data = await res.json();
    return data.content?.[0]?.text || '{}';
  }

  // 3. Google Gemini (Default / Built-in or Custom Key)
  const geminiKey = customKey || process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    throw new Error('Gemini API key is not configured.');
  }

  const client = new GoogleGenAI({
    apiKey: geminiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const preferredModel = (config?.model && config.model !== 'gemini-3.8-flash')
    ? config.model
    : 'gemini-flash-latest';

  const candidateModels = [
    preferredModel,
    'gemini-flash-latest',
    'gemini-3.1-flash-lite',
  ];
  const uniqueModels = Array.from(new Set(candidateModels));

  let lastError: any = null;
  for (const m of uniqueModels) {
    try {
      const response = await client.models.generateContent({
        model: m,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
        },
      });
      if (response.text) {
        return response.text;
      }
    } catch (err: any) {
      lastError = err;
      const errMsg = err?.message || String(err);
      if (errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED')) {
        // Quota exhausted on free tier
        throw new Error('QUOTA_EXHAUSTED: Gemini rate limit reached for this key. Please use your custom Gemini Pro, OpenAI, or Claude key in Brain Settings.');
      }
      console.warn(`Gemini model ${m} attempt failed, trying fallback:`, errMsg);
    }
  }

  throw lastError || new Error('Failed to generate response from Gemini API.');
}

// Server-side default Gemini API client initialization
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    hasApiKey: Boolean(apiKey),
    hasOpenAiKey: Boolean(process.env.OPENAI_API_KEY),
    hasClaudeKey: Boolean(process.env.ANTHROPIC_API_KEY),
    hasGroqKey: Boolean(process.env.GROQ_API_KEY),
    defaultModel: 'gemini-flash-latest',
  });
});

// Test connection endpoint for user-configured brain (Gemini Pro, ChatGPT, Claude, Groq)
app.post('/api/test-brain-connection', async (req: Request, res: Response) => {
  try {
    const { brainConfig } = req.body;
    const provider = brainConfig?.provider || 'gemini';
    const defaultModel =
      provider === 'gemini'
        ? 'gemini-flash-latest'
        : provider === 'groq'
        ? 'llama-3.3-70b-versatile'
        : provider === 'openai'
        ? 'gpt-4o'
        : 'claude-3-7-sonnet-20250219';
    const model = brainConfig?.model || defaultModel;
    const customKey = brainConfig?.customApiKey?.trim();

    if (provider === 'gemini' && !customKey) {
      // Testing default Gemini built-in key
      try {
        const testResult = await callAiBrain({
          config: { provider: 'gemini', model: 'gemini-flash-latest' },
          prompt: 'Return JSON: {"status": "ok", "message": "Connection verified"}',
        });
        parseJsonResponse(testResult);
        return res.json({ success: true, message: `Connected to Gemini (${model}) successfully!` });
      } catch (gemErr: any) {
        if (gemErr.message?.includes('QUOTA_EXHAUSTED') || gemErr.message?.includes('429')) {
          return res.status(200).json({
            success: false,
            message: 'Default free tier daily quota reached. Please enter your Groq, Gemini Pro, OpenAI, or Claude API key below.',
          });
        }
        return res.status(400).json({ success: false, error: gemErr.message || 'Connection failed' });
      }
    }

    const testResult = await callAiBrain({
      config: { ...brainConfig, model },
      prompt: 'Return JSON: {"status": "ok", "message": "Connection verified successfully!"}',
    });
    parseJsonResponse(testResult);
    res.json({
      success: true,
      message: `Connected to ${provider.toUpperCase()} (${model}) successfully! API key is active.`,
    });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Connection failed' });
  }
});

// Guided Trend Hunting & Mission Endpoint
app.post('/api/trend-guide', async (req: Request, res: Response) => {
  try {
    const { modeQuery } = req.body;
    if (!modeQuery) {
      res.status(400).json({ error: 'modeQuery is required' });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: 'Gemini API not configured' });
      return;
    }

    const prompt = `You are an elite Instagram viral trend researcher and explore-algorithm engineer.
The user wants to create an Instagram post/reel in the mode/vibe: "${modeQuery}".

Specialize deeply if the query aligns with these 4 flagship channels:
1. "superintelliget" / Tech Craftsman & Electrician x Telecom x AI/AEO:
   Highlight luxury building installation timelapses, conduit routing, networking racks, and high-leverage tips for AI, SEO, AEO (Answer Engine Optimization for Perplexity & AI Overviews), and 3D modeling.
2. "pixeljammer" / Houdini Generative Art & Explore Visuals:
   Highlight procedural particle physics, universe/nebula cosmic renders, fluid dynamics, ambient chill music, and infinite loop watch-time hooks designed for Instagram Explore.
3. "Healing & Happiness Diary" / Self-Growth:
   Highlight digital diary aesthetic, handwritten notes, gentle soul reminders, choosing happiness every day, and mindful emotional recovery.
4. "Trend Vibe & Dance Jokes" / Viral Comedy & Trending Audio:
   Highlight viral dance transitions, comedy skits, relatable daily struggles, comedic on-screen text overlays, and high-momentum DM share loops.

Provide an actionable, beginner-friendly Trend Hunting Guide for Instagram.
The user will be instructed on what to search on Instagram Explore right now to find winning inspiration.

Return JSON format:
{
  "modeName": "e.g. Superintelligent (Tech Craftsman & AI/AEO)",
  "vibeTag": "superintelliget | pixeljammer | healing_diary | dance_jokes | custom",
  "themeColor": "#00f2fe",
  "whyItWorksOnExplore": "1-sentence explanation of why this vibe triggers Instagram dwell time and DM shares.",
  "instagramSearchKeywords": [
    "luxury building electrician timelapse",
    "aeo answer engine optimization tips",
    "hands on tech craftsman POV"
  ],
  "audioSoundSearch": [
    "Cyberpunk low-tempo synth with ↗️ trending icon",
    "Deep industrial ambient beat"
  ],
  "topHookPatterns": [
    "From wiring luxury penthouses to mastering AI algorithms: 3 rules of leverage.",
    "Why your SEO is dying in 2026: The rise of AEO and Perplexity indexing.",
    "POV: When you build the physical server racks AND the AI models running on them."
  ],
  "guidedMissionQuestions": [
    "Search one of the keywords above on Instagram Explore tab.",
    "Look for Reels with over 50k likes that use high-speed timelapses or procedural loops.",
    "Notice the sound name (check for the small trending arrow next to the audio)."
  ],
  "suggestedTopic": "A ready-to-use viral topic if the user wants instant inspiration",
  "suggestedAudioName": "Cyberpunk Tech Horizon (No Copyright 118 BPM)"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    res.json({
      success: true,
      data: JSON.parse(response.text || '{}'),
    });
  } catch (err: any) {
    console.error('Trend guide error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Full Post & Prompt Package Generation Endpoint
app.post('/api/generate-post', async (req: Request, res: Response) => {
  try {
    const {
      topic,
      personaId,
      personaName,
      personaDescription,
      signatureTone,
      signatureSignoff,
      aspectRatio,
      contentType, // 'reel' | 'carousel' | 'single'
      targetAudience,
      extraInstructions,
    } = req.body;

    if (!topic) {
      res.status(400).json({ error: 'Topic is required' });
      return;
    }

    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
        fallbackAvailable: true,
      });
      return;
    }

    const systemPrompt = `You are the master viral Instagram growth architect and high-ticket client acquisition engineer specializing in global English-language social media dominance, Explore-algorithm hacking, and freelance client conversion.
Your goal is to engineer complete, high-converting English Instagram content packages that capture 100% of audience attention in 0-1.5 seconds, sustain 100% watch-time, trigger viral comment/save loops, and convert viewers into inbound freelance website, AI, and SEO clients.

Language and Market Rules:
1. PRIMARY LANGUAGE: 100% English. Native, snappy, highly engaging, professional yet conversational. NO Persian/Farsi. All headlines, captions, carousels, hashtags, and CTAs must be in English.
2. AUDIENCE TARGETING & CLIENT ACQUISITION:
   - For "@superintelliget": Target business owners, founders, agencies, and high-ticket clients looking for website development, AI workflows, Answer Engine Optimization (AEO), and technical consulting. Combine physical job-site electrical & telecom craftsmanship (timelapses in luxury buildings) with high-value digital solutions to establish supreme authority and work ethic. Add strong client-inbound CTAs (e.g., "DM 'WEBSITE' or 'AI' for a free 10-minute architecture audit", "Save this roadmap before hiring your next web dev").
   - For "@pixeljammer": Target global digital artists, VFX enthusiasts, 3D studios, and Explore page scrollers with mesmerizing Houdini procedural simulations and universe-scale renders.
   - For "Choose Happiness • Digital Diary": Target mindful creators, entrepreneurs, and busy professionals with heartfelt self-growth and conscious happiness prompts.
   - For "Trend Vibe & Dance Jokes": Target tech workers, creatives, and global scrollers with relatable humor, viral dance trends, and comedic text overlays.
3. SIGNATURE VOICE & TONE: Maintain strict consistency with the selected persona and signature signoff: "${signatureSignoff}".
4. INSTAGRAM ALGORITHM & CLIENT CONVERSION: Include specific triggers for 0-1.5s stop-rate hooks, curiosity gaps, comment loop CTAs, and explore SEO keywords in English.
5. AFTER EFFECTS & PHOTOSHOP BLUEPRINT: Provide exact layer breakdown and subtle animation instructions for After Effects (e.g. 2.5D parallax, dust particles, slow camera zoom, speed ramping).
6. AUDIO VIBE: Recommend a copyright-free music vibe, BPM, mood, and search term for YouTube Audio Library / Pixabay.

Persona: ${personaName} (${personaId})
Description: ${personaDescription}
Signature Tone: ${signatureTone}
Aspect Ratio: ${aspectRatio || '4:5'}
Format: ${contentType || 'reel'}
`;

    const prompt = `Topic: "${topic}"
Target Audience: ${targetAudience || 'Global English-speaking founders, creators & Instagram Explore audience'}
Additional notes: ${extraInstructions || 'Maximize freelance client acquisition, viral reach, and high-ticket authority'}

Generate a JSON object matching this exact structure:
{
  "hookEnglish": "Explosive, pattern-interrupt English hook for on-screen text overlay (max 10 words)",
  "hookPersian": "Same explosive English hook (mirrored for system compatibility)",
  "bodyEnglish": "Main caption and video script in English with high-retention spacing, line breaks, authority hooks, and client conversion CTA",
  "bodyPersian": "Clean English summary of key value points",
  "trendyEnglishCaption": "Ultra-trendy, high-converting English caption with a viral scroll-stopping 1st line, spacing, bullet points, client inquiry CTA (e.g. 'DM WEBSITE for a free audit'), and hashtag stack",
  "signatureSignoff": "${signatureSignoff || '— Building systems that scale and generate real revenue.'}",
  "carouselSlides": [
    {
      "slideNumber": 1,
      "headlineEnglish": "Slide 1 English punchy headline",
      "headlinePersian": "Slide 1 English punchy headline",
      "bodyEnglish": "Slide 1 actionable breakdown in English",
      "bodyPersian": "Slide 1 actionable breakdown",
      "visualCue": "Visual composition cue for Photoshop / Figma / Canva"
    }
  ],
  "visualPrompt": "Comprehensive Midjourney v6.1 / Gemini Image prompt in English with subject, composition, cinematic lighting, color palette, camera lens (e.g. 35mm f/1.4), texture, and mood for ${aspectRatio}",
  "afterEffectsBlueprint": {
    "photoshopPrep": "How to cut out and prep layers in Photoshop (subject cutout, background content-aware fill, text layer, atmospheric smoke)",
    "layerStack": ["Background plate (defocused)", "Ambient atmospheric dust/fog", "Subject cutout (2.5D Z-axis)", "Kinetic English typography (Plus Jakarta Sans Bold)", "Grain & LUT adjustment"],
    "animationSteps": [
      "Camera push: Z-axis position move from 0 to -120px over 6 seconds",
      "Subject subtle loop: Puppet pin breath loop with 2% scale oscillation",
      "Particle overlay: Dust/light leaks on Screen mode at 15% opacity",
      "Text kinetic entrance: Smooth easeIn slide up with 0.15s per-word stagger"
    ],
    "speedRamping": "Start at 150% speed for 0.8s, slow to 90% during core hook, punch in at 130% for CTA",
    "renderSettings": "1080x1350 (4:5) or 1080x1920 (9:16) at 30fps / 60fps, ProRes 422 or H.264 at 25Mbps"
  },
  "soundDesign": {
    "trackNameVibe": "e.g. Cyberpunk Tech Horizon / Deep Industrial Lo-Fi / Upbeat Pulse",
    "genre": "Ambient / Tech Synth / Lo-Fi / Cinematic / Pop",
    "bpm": 118,
    "copyrightFreeSource": "YouTube Audio Library / Pixabay / Free Music Archive",
    "searchQuery": "Search keyword for royalty-free library",
    "dropTiming": "Drop at 0:02.3s synced with visual punchline cut",
    "audioVibePrompt": "Detailed AI music generation prompt for Lyria / Suno"
  },
  "algorithmHaunt": {
    "stopRateHookScore": 98,
    "retentionTactic": "Curiosity gap at 3 seconds + seamless looping transition",
    "commentLoopCTA": "Call to action that forces viewers to comment a keyword (e.g., 'Comment AUDIT to get the free 2026 Website & AEO Roadmap in DM')",
    "saveTrigger": "Actionable B2B framework that business owners and creators save immediately",
    "shareTrigger": "Relatable insight that viewers forward to colleagues, co-founders, or friends",
    "fastPacedCutPacing": "Cut every 0.8s with visual zoom-in punches and swoosh SFX",
    "hiddenSeoKeywords": ["web development", "freelance web designer", "ai automation", "aeo optimization", "seo tips 2026", "luxury building tech", "houdini art", "explore algorithm"],
    "hashtagTiers": {
      "broadExplore": ["#explorepage", "#viralreels", "#webdesign", "#artificialintelligence", "#trending"],
      "nichePersian": ["#webdeveloper", "#freelancedesigner", "#aeo", "#seotips", "#techfounder"],
      "lowCompetition": ["#clientacquisition", "#luxurypenthousebuild", "#houdini3d", "#perplexityaiseo"],
      "signatureBrand": ["#Superintelligent", "#PixelJammer", "#AlgoGhost"]
    }
  },
  "repostSnippetPlan": {
    "bestSnippetTimestamp": "0:01 - 0:07",
    "remixHookVariation": "Alternate hook line for 14-day recycled repost",
    "repostAngle": "Repurpose as a carousel cover or Story sticker poll"
  }
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    const responseText = response.text || '{}';
    const parsedData = JSON.parse(responseText);

    res.json({
      success: true,
      data: parsedData,
    });
  } catch (error: any) {
    console.error('Gemini post generation error:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate post package',
    });
  }
});

// Meta Prompt Generator (Generates ultra-engineered prompts for users to paste into Gemini / Claude / Midjourney)
app.post('/api/generate-prompt-blueprint', async (req: Request, res: Response) => {
  try {
    const { topic, personaName, signatureTone, goal } = req.body;

    if (!ai) {
      res.status(503).json({ error: 'Gemini API not available' });
      return;
    }

    const prompt = `Create 3 master-level AI prompts that the user can copy-paste directly into Gemini 3 Pro, Claude, or Midjourney to produce viral Instagram content and inbound freelance website/AI clients for an international English-speaking audience.
Topic: "${topic || 'Freelance Web Dev & AI Client Acquisition'}"
Persona: ${personaName}
Tone: ${signatureTone}
Goal: ${goal || 'Viral Explore Page Growth & High-Paying Client Acquisition'}

Format response as JSON:
{
  "geminiPostWriterPrompt": "Full system instruction + user prompt for Gemini Pro to write 7 days of daily high-converting English posts with exact signature voice, viral hooks, and freelance client acquisition CTAs",
  "midjourneyVisualPrompt": "Ultimate visual generation prompt for Midjourney v6 / Gemini Image with camera lens, lighting, aspect ratio, color palette, and negative space for bold English typography",
  "afterEffectsDirectorPrompt": "Prompt for an AI video / motion director detailing scene-by-scene camera movements, keyframe transitions, and kinetic English text animations",
  "commentAutomationPrompt": "Prompt to generate high-converting ManyChat / DM autoresponder reply that delivers the free website/AI/SEO audit roadmap and books discovery calls"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    res.json({
      success: true,
      data: JSON.parse(response.text || '{}'),
    });
  } catch (error: any) {
    console.error('Error generating prompt blueprint:', error);
    res.status(500).json({ error: error.message });
  }
});

// Stage-2 Prompt Refiner & Optical Director (Second Gemini Instance)
app.post('/api/refine-image-prompt', async (req: Request, res: Response) => {
  try {
    const { originalPrompt, userNotes, stylePreset, aspectRatio, targetEngine } = req.body;
    if (!originalPrompt) {
      res.status(400).json({ error: 'originalPrompt is required' });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: 'Gemini API not configured' });
      return;
    }

    const systemInstruction = `You are a legendary AI Cinematographer, Optical Director, and World-Class Midjourney / Gemini Image Prompt Engineer.
Your task is to take a base text prompt and execute an advanced "Level 2 Refinement Pass" to make it produce hyper-realistic, award-winning visual masterpieces for Instagram.

You must:
1. Optical Architecture: Specify exact cinema camera body (e.g. ARRI Alexa 65, Hasselblad H6D-100c), focal length (35mm f/1.4, 50mm f/1.2, 85mm anamorphic), lens manufacturer (Cooke Anamorphic /i, Zeiss Master Prime), depth of field, and bokeh characteristics.
2. Lighting Masterclass: Replace vague lighting with exact volumetric techniques (chiaroscuro, Rembrandt lighting, 3200K tungsten backlight, subtle atmospheric haze, anamorphic horizontal lens flare).
3. Texture & Film Emulation: Add authentic analog film grain (Kodak Portra 400 / 800, Cinestill 800T halation, tactile fabric weave, pore micro-details).
4. Composition for Typography: Leave deliberate clean negative space in the upper or lower third specifically reserved for bold English typography and technical graphic overlays.
5. Critic Feedback & Director Notes: Explain exactly why each adjustment was made and provide actionable tips for the creator when editing in Photoshop and After Effects.`;

    const prompt = `Base Image Prompt: "${originalPrompt}"
User Refinement Notes & Directives: "${userNotes || 'Make it hyper-realistic, moody, and cinematic with high contrast'}"
Style Aesthetic: "${stylePreset || 'Cinematic 35mm Neo-Noir'}"
Aspect Ratio: "${aspectRatio || '4:5'}"
Target Engine: "${targetEngine || 'Midjourney v6.1 / Gemini Image'}"

Generate a JSON object:
{
  "refinedPrompt": "The ultimate expanded, production-grade image prompt with all optical, lighting, and textural parameters",
  "refinementNotes": [
    "Optical upgrade: Switched to 50mm f/1.2 for dramatic depth separation",
    "Lighting architecture: Added 3-point cinematic Rembrandt lighting with volumetric fog",
    "Texture realism: Embedded Kodak Portra 800 film grain and skin micro-texture",
    "Negative space: Allocated top 30% for bold English title and technical HUD overlay"
  ],
  "cameraSpecs": {
    "camera": "ARRI Alexa Mini LF / Hasselblad H6D-100c",
    "lens": "Cooke Anamorphic /i 40mm T2.3",
    "aperture": "f/1.4 shallow focus",
    "lighting": "Volumetric Rembrandt with subtle rim light",
    "filmStock": "Kodak Portra 800 with 15% halation"
  },
  "negativePrompt": "deformed hands, plastic skin, oversaturated cartoon, blurry text, flat lighting, 3d render look, watermark",
  "photoshopLayeringTip": "Separate background cleanly with 20px feathered edge; keep dust particles on separate Screen blend mode layer."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    res.json({
      success: true,
      data: JSON.parse(response.text || '{}'),
    });
  } catch (err: any) {
    console.error('Refine prompt error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Instagram Insights Screenshot Vision Parser (Multimodal Gemini 3.8 Flash)
app.post('/api/extract-insights', async (req: Request, res: Response) => {
  try {
    const { images, accountHandle } = req.body;
    if (!images || !Array.isArray(images) || images.length === 0) {
      res.status(400).json({ error: 'At least one screenshot image is required' });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: 'Gemini API not configured' });
      return;
    }

    const imageParts = images.map((img: { mimeType?: string; data: string }) => ({
      inlineData: {
        mimeType: img.mimeType || 'image/jpeg',
        data: img.data.replace(/^data:image\/\w+;base64,/, ''),
      },
    }));

    const systemInstruction = `You are an expert Instagram analytics vision auditor.
Examine the provided screenshot(s) of an Instagram Post Insights, Reel Overview, or Audience Metrics screen for account ${accountHandle || 'selected'}.
Extract all readable engagement numbers accurately. If a metric is not visible, estimate intelligently based on ratios or set to 0.
Return JSON format:
{
  "postTitle": "Detected title or first line of hook/caption",
  "views": 15400,
  "reach": 12200,
  "likes": 1420,
  "comments": 182,
  "shares": 490,
  "saves": 780,
  "watchTimeSeconds": 8.4,
  "retentionRate": 68,
  "notes": "Audience save-rate is exceptionally high at 6.4%, meaning this post qualified for Explore syndication."
}`;

    const promptText = `Analyze these ${images.length} Instagram insight screenshot(s) and extract the exact performance reactions, reach, saves, shares, and post title.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: [
        ...imageParts,
        { text: promptText },
      ],
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    res.json({
      success: true,
      data: JSON.parse(response.text || '{}'),
    });
  } catch (err: any) {
    console.error('Extract insights error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Daily Routine Scheduler Endpoint
app.post('/api/generate-daily-routine', async (req: Request, res: Response) => {
  try {
    const { personaName, signatureTone, signatureSignoff, niche } = req.body;

    if (!ai) {
      res.status(503).json({ error: 'Gemini API not available' });
      return;
    }

    const prompt = `Create an Instagram daily growth and client acquisition routine schedule in 100% English for persona "${personaName}" with tone "${signatureTone}" and signature signoff "${signatureSignoff}" in niche "${niche}".
Provide 4 distinct daily touchpoints:
1. 08:30 Morning Awakener (Story / Question / Vibe check / Behind the scenes)
2. 13:30 Midday High-Value Breakdown (Carousel / Save magnet / Client case study)
3. 19:45 Prime-time Explore Reel (High-speed viral motion reel / Timelapses & Tips)
4. 23:00 Late-night Signature Authority (Signature reflection & client DM CTA)

Return JSON format:
{
  "routineName": "The Daily Client & Growth Protocol",
  "signatureTone": "${signatureTone}",
  "slots": [
    {
      "time": "08:30 AM",
      "format": "Interactive Story & Poll",
      "objective": "High early-morning tap-through rate & algorithm warmup",
      "hookEnglish": "Morning hook in English",
      "hookPersian": "Morning hook in English",
      "actionPlan": "What to do in 3 bullet points"
    },
    {
      "time": "13:30 PM",
      "format": "4:5 Carousel (5-7 Slides)",
      "objective": "Maximize bookmarks & saves (Client lead generator)",
      "hookEnglish": "Carousel hook in English",
      "hookPersian": "Carousel hook in English",
      "actionPlan": "What to do in 3 bullet points"
    },
    {
      "time": "19:45 PM",
      "format": "9:16 Fast-Paced Reel (8-12s)",
      "objective": "High-velocity Explore Page intrusion",
      "hookEnglish": "Reel hook in English",
      "hookPersian": "Reel hook in English",
      "actionPlan": "What to do in 3 bullet points"
    },
    {
      "time": "23:00 PM",
      "format": "Single Image / Moody Loop & Signature Signoff",
      "objective": "High-ticket authority, DM leads & community connection",
      "hookEnglish": "Late-night hook in English",
      "hookPersian": "Late-night hook in English",
      "actionPlan": "What to do in 3 bullet points"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    res.json({
      success: true,
      data: JSON.parse(response.text || '{}'),
    });
  } catch (error: any) {
    console.error('Error generating daily routine:', error);
    res.status(500).json({ error: error.message });
  }
});

// Persona Battle & A/B Testing Simulator
app.post('/api/persona-battle', async (req: Request, res: Response) => {
  try {
    const { topic } = req.body;
    if (!topic) {
      res.status(400).json({ error: 'Topic is required' });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: 'Gemini API not available' });
      return;
    }

    const prompt = `Simulate an A/B Persona Battle for the Instagram topic: "${topic}".
Compare how this topic is handled across these 6 distinct persona channels:
1. "superintelliget" (Superintelligent - Electrician & Telecom craftsman x AI, SEO, AEO & 3D leverage, lux building timelapses)
2. "pixeljammer" (Pixel Jammer - Mesmerizing Houdini procedural dynamics, universe-scale cosmic art, calm ambient lo-fi Explore loops)
3. "healing_diary" (Choose Happiness • Digital Diary - Soft aesthetic journal, self-growth, daily gratitude, gentle mindful reminders)
4. "dance_jokes" (Trend Vibe & Dance Jokes - Hilarious relatable comedy, viral dance transitions, trending Reels audio sync, meme punchlines)
5. "dark_lonely" (Dark & Lonely - Melancholy 3 AM rainy streets, midnight existentialism, quiet empathy)
6. "fitness_hustle" (Energetic Fitness & Hard Discipline - Brutal accountability, no excuses, high-contrast intensity)

Return JSON with an array of all 6 personas:
{
  "topic": "${topic}",
  "results": [
    {
      "personaId": "superintelliget",
      "personaName": "Superintelligent",
      "persianHook": "Primary high-contrast English hook (focused on client conversion/viral Explore)",
      "englishSubtitle": "Punchy subtitle or B2B client value proposition",
      "visualStyle": "Visual aesthetic",
      "musicVibe": "Audio mood & BPM",
      "predictedExploreScore": 96,
      "whyItVirals": "Exploration reasoning"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    res.json({
      success: true,
      data: JSON.parse(response.text || '{}'),
    });
  } catch (error: any) {
    console.error('Error running persona battle:', error);
    res.status(500).json({ error: error.message });
  }
});

// Dedicated AI Helper Workspace: Brainstorm Ideas tailored to specific channel
app.post('/api/brainstorm-ideas', async (req: Request, res: Response) => {
  const { account, creatorIntent, customDirectives, brainConfig } = req.body;
  if (!account) {
    res.status(400).json({ error: 'Account context is required' });
    return;
  }

  const prompt = `You are the dedicated AI Growth Partner & Content Architect for the Instagram account "${account.handle}" (${account.name}).

CHANNEL PROFILE & LOCKED SIGNATURE:
- Channel Vibe / Mode: "${account.mode}"
- Signature Voice & Bio: "${account.signatureVoice}"
- Mandatory Signature Signoff: "${account.signatureSignoff}"
- Target Audience & Goals: "${account.targetAudience}"

CREATOR INPUT & EXPLANATION:
"${creatorIntent || 'Generate 5 high-converting, viral ideas that reflect this channel identity and attract our target audience'}"
${customDirectives ? `ADDITIONAL CREATOR DIRECTIVES: "${customDirectives}"` : ''}

CRITICAL RULES:
- NO generic fluffy motivational quotes or corporate jargon.
- Deliver REAL, actionable, high-agency ideas that work on the real Instagram algorithm in 2026.
- The 0-1.5s hook must be unignorable on-screen text that interrupts scrolling.
- Include tangible visual execution details (what to film or generate).

Return JSON in this format:
{
  "channelAgentSummary": "Brief 1-sentence recap of what the agent is prioritizing for this specific channel",
  "searchGuidance": {
    "recommendedKeywords": ["3-4 exact search terms to explore on Instagram"],
    "whatToLookFor": "1-2 sentences on what visual patterns to look for on Explore"
  },
  "ideas": [
    {
      "id": "idea_1",
      "title": "Punchy Title of the Idea",
      "hookText": "Exact on-screen 0-1.5s hook text that stops scrolling",
      "format": "Reel (9s Motion Loop) | Carousel (5 Slides) | Single Image (Detailed Study)",
      "narrativeAngle": "The core story or psychological angle behind this post",
      "whyItWorks": "Why the Instagram Explore recommendation engine will syndicate this post",
      "clientOrGrowthOutcome": "What this post achieves (e.g. Inbound DMs, saves, Explore followers)",
      "suggestedAudioQuery": "Search term for copyright-free / trending background sound"
    }
  ]
}`;

  try {
    const rawResponse = await callAiBrain({
      config: brainConfig,
      prompt,
    });

    const parsed = parseJsonResponse(rawResponse);
    if (parsed?.ideas && parsed.ideas.length > 0) {
      res.json({
        success: true,
        data: parsed,
        engine: brainConfig?.provider || 'gemini',
        model: brainConfig?.model || 'gemini-flash-latest',
      });
      return;
    }
  } catch (error: any) {
    console.warn('Live LLM brainstorm failed or quota limited, using algorithmic procedural generator:', error.message || error);
  }

  // Seamless procedural fallback tailored to the specific channel and creator intent
  const fallbackData = generateProceduralBrainstorm(account, creatorIntent);
  res.json({
    success: true,
    data: fallbackData,
    engine: 'algorithmic_procedural',
    notice: 'Generated using Smart Algorithmic Engine (Free Gemini quota reached. You can plug in your Gemini Pro, OpenAI, or Claude key in Brain Settings for live LLM generation).',
  });
});

// Dedicated AI Helper Workspace: Refine a Single Brainstormed Idea with Custom Creative Directive
app.post('/api/refine-single-idea', async (req: Request, res: Response) => {
  const { idea, directive, account, brainConfig } = req.body;
  if (!idea || !account) {
    res.status(400).json({ error: 'Idea and account are required' });
    return;
  }

  const prompt = `You are the master viral Instagram growth strategist for "${account.handle}".
CHANNEL PROFILE:
- Vibe / Mode: "${account.mode}"
- Signature Voice: "${account.signatureVoice}"
- Signature Signoff: "${account.signatureSignoff}"
- Target Audience: "${account.targetAudience}"

ORIGINAL IDEA:
- Title: "${idea.title}"
- Hook: "${idea.hookText}"
- Narrative Angle: "${idea.narrativeAngle}"
- Format: "${idea.format}"

USER REFINEMENT DIRECTIVE:
"${directive || 'Make the hook 10x more shocking, contrarian, and client-converting'}"

TASK:
Refine and upgrade this specific idea to be sharper, more viral, and strictly aligned with the creator's directive.

Return JSON in this format:
{
  "id": "${idea.id}",
  "title": "Refined punchy title",
  "hookText": "Refined scroll-stopping 0-1.5s hook text",
  "format": "${idea.format}",
  "narrativeAngle": "Refined deep story angle with high-retention payoff",
  "whyItWorks": "Algorithmic explore syndication logic",
  "clientOrGrowthOutcome": "Direct business/client outcome",
  "suggestedAudioQuery": "Refined audio search term"
}`;

  try {
    const rawResponse = await callAiBrain({
      config: brainConfig,
      prompt,
    });

    const parsed = parseJsonResponse(rawResponse);
    if (parsed?.hookText) {
      res.json({
        success: true,
        data: parsed,
      });
      return;
    }
  } catch (error: any) {
    console.warn('Live LLM refine idea failed, using procedural refinement:', error.message || error);
  }

  // Fallback procedural refine
  const refinedIdea = {
    ...idea,
    title: `${idea.title} [Polished]`,
    hookText: directive ? `"${directive.toUpperCase()}": ${idea.hookText}` : `Truth: ${idea.hookText}`,
    narrativeAngle: `${idea.narrativeAngle} Specifically enhanced for: ${directive || 'sharper explore retention'}.`,
    whyItWorks: `Optimized for Instagram dwell time and private DM shares via ${directive || 'high-contrast hook'}`,
    clientOrGrowthOutcome: `Commands executive authority and targeted inbound DMs for ${account.handle}.`,
  };

  res.json({
    success: true,
    data: refinedIdea,
  });
});

// Dedicated AI Helper Workspace: Expand Agreed Text into Detailed Prompts (Image, Video JSON, Caption, Hacks)
app.post('/api/expand-idea-to-prompts', async (req: Request, res: Response) => {
  const { agreedText, account, videoLengthSeconds, aspectRatio, customDirectives, brainConfig } = req.body;
  if (!agreedText || !account) {
    res.status(400).json({ error: 'Agreed text and account are required' });
    return;
  }

  const length = Number(videoLengthSeconds) || 9;
  const ratio = aspectRatio || '4:5';

  const prompt = `You are an elite Instagram Prompt Engineer, AI Cinematographer, and Viral Growth Strategist.
The creator has finalized the text of an idea for their Instagram channel:
Channel: "${account.handle}" (${account.name})
Channel Mode: "${account.mode}"
Signature Voice: "${account.signatureVoice}"
Mandatory Signature Signoff: "${account.signatureSignoff}"
Target Audience: "${account.targetAudience}"

AGREED IDEA TEXT:
"${agreedText}"

SPECS:
- Video Target Length: ${length} seconds
- Aspect Ratio: ${ratio}
${customDirectives ? `- Creator Tweak Directive: "${customDirectives}"` : ''}

TASK:
Grow and refine this agreed text into a production-ready package:
1. Detailed Midjourney v6.1 / Gemini Image Prompt:
   Include exact camera body, optical lens, lighting setup, color palette, surface textures, and deliberate negative space for typography. Embody the signature style of this channel.
2. Video Prompt & JSON Blueprint (${length} seconds):
   Frame-by-frame pacing, After Effects camera push (2.5D parallax), speed ramping cadence (e.g. 160% to 100% to 70%), beat drop synchronization, and render settings.
3. High-Converting Instagram Caption:
   Engineered hook on line 1, generous readable line breaks, high-value value breakdown, comment/DM call to action, and concluding with the EXACT signature signoff: "${account.signatureSignoff}".
4. Growth Hacks & Tricks (even unorthodox/nasty exploits):
   3 specific tactics to maximize Explore distribution, dwell time, and private DM shares for this post.
5. Organized Hashtag Matrix:
   Categorized into Broad Explore (500k+), Niche Industry (100k-500k), Low Competition (10k-100k), and Signature Brand.

Return JSON in this format:
{
  "agreedText": "${agreedText.replace(/"/g, '\\"')}",
  "imagePrompt": "Detailed cinematic prompt for Midjourney/Gemini Image with optics, lighting, camera and negative space",
  "imageDirectorNotes": "1-2 sentences explaining the visual composition and camera choice",
  "videoBlueprint": {
    "targetLengthSeconds": ${length},
    "timelineCuts": [
      { "timeframe": "0:00 - 0:01.2s", "scene": "Visual description", "speed": "160%", "camera": "Camera move" },
      { "timeframe": "0:01.2 - 0:0${Math.floor(length * 0.75)}s", "scene": "Visual description", "speed": "100%", "camera": "Camera move" },
      { "timeframe": "0:0${Math.floor(length * 0.75)} - 0:0${length}s", "scene": "Punchline resolution & seamless loop connection", "speed": "70%", "camera": "Camera move" }
    ],
    "afterEffectsRecipe": "Step-by-step After Effects layer ordering, puppet pin breathing, and motion blur",
    "speedRampingCurve": "160% initial punch -> 100% steady read -> 70% slow-mo impact",
    "audioDropMarker": "Bass drop at 0:01.8s synced with primary headline reveal",
    "renderSettings": "1080x1350 (4:5) or 1080x1920 (9:16) H.264 24Mbps 30fps"
  },
  "caption": "Full high-converting Instagram caption with paragraph spacing and finishing with exact signature signoff",
  "hacksAndTricks": [
    {
      "name": "Hack name",
      "category": "DWELL TIME | DM VELOCITY | AUDIO EXPLOIT | MANYCHAT",
      "instruction": "Concrete step the creator should execute",
      "whyItWorks": "Algorithmic mechanism"
    }
  ],
  "organizedHashtags": {
    "broadExplore": ["#explore", "#viral", "#reels"],
    "nicheIndustry": ["#targetedtag1", "#targetedtag2", "#targetedtag3"],
    "lowCompetition": ["#lowcomptag1", "#lowcomptag2"],
    "signatureBrand": ["#${account.handle.replace('@', '')}", "#AlgoGhost"]
  },
  "soundRecommendation": {
    "trackMood": "Mood description",
    "bpm": 124,
    "searchQuery": "Search query for copyright-free audio",
    "trendingAudioTrick": "1% volume attribution technique"
  }
}`;

  try {
    const rawResponse = await callAiBrain({
      config: brainConfig,
      prompt,
    });

    const parsed = parseJsonResponse(rawResponse);
    if (parsed?.imagePrompt && parsed?.caption) {
      const normalizedData = {
        agreedText,
        // Result 1: Prompt for searching for SEO & Trends (with organized tags)
        seoTrendPrompt: parsed.seoTrendPrompt || {
          searchPrompt: `Search Instagram Explore and AEO for "${agreedText}" targeting ${account.targetAudience}. Identify 0.8s scroll-stopping visual hooks and keyword queries for ${account.handle}.`,
          targetKeywords: parsed.searchGuidance?.recommendedKeywords || (account.pinnedHashtags?.slice(0, 4)) || ['3d website', 'ai engineering', 'explore trend'],
          exploreGuidance: parsed.searchGuidance?.whatToLookFor || 'Focus on 0.8s cuts and high-contrast typography.',
          organizedTags: (account.pinnedHashtags && account.pinnedHashtags.length > 0) ? account.pinnedHashtags : [`#${account.handle.replace('@', '')}`, '#explorepage', '#viralreels'],
        },
        // Result 2: Prompt for image generation
        imagePrompt: parsed.imagePrompt,
        imageDirectorNotes: parsed.imageDirectorNotes || 'Engineered with cinematic lighting and typography negative space.',
        // Result 3: Prompt for thumbnail, caption, and info
        thumbnailCaptionInfo: parsed.thumbnailCaptionInfo || {
          thumbnailPrompt: `Eye-level high-contrast cover art for "${agreedText.slice(0, 50)}". Bold minimalist typography overlay: "${agreedText.slice(0, 36)}". High visual hierarchy, 4:5 aspect ratio, clean negative space, signature tone of ${account.handle}.`,
          caption: parsed.caption,
          postInfoNotes: 'Prime posting time: 11:30 AM or 7:00 PM local. 0.8s visual contrast jump cut.',
        },
        caption: parsed.caption,
        // Result 4: JSON prompt for video generation
        videoBlueprint: parsed.videoBlueprint,
        // Result 5: No copyright music type / idea matching the mood
        soundRecommendation: {
          musicType: parsed.soundRecommendation?.musicType || 'Industrial Tech Cyberpunk / Dark Minimal Synth',
          trackMood: parsed.soundRecommendation?.trackMood || 'Deep cybernetic synthwave with punchy sub-bass drop',
          bpm: parsed.soundRecommendation?.bpm || 124,
          searchQuery: parsed.soundRecommendation?.searchQuery || 'Minimal Techno Cyberpunk 124 BPM royalty free',
          trendingAudioTrick: parsed.soundRecommendation?.trendingAudioTrick || '1% volume slider trick in Instagram editor',
        },
        hacksAndTricks: parsed.hacksAndTricks || [],
        organizedHashtags: parsed.organizedHashtags || {},
      };

      res.json({
        success: true,
        data: normalizedData,
      });
      return;
    }
  } catch (error: any) {
    console.warn('Live LLM expand idea failed, using procedural expansion:', error.message || error);
  }

  const fallbackPackage = generateProceduralExpandedPackage(
    agreedText,
    account,
    length,
    ratio,
    customDirectives
  );

  res.json({
    success: true,
    data: fallbackPackage,
    engine: 'algorithmic_procedural',
    notice: 'Generated with Smart Algorithmic Engine (Free Gemini quota reached. You can plug in your Gemini Pro, OpenAI, or Claude key in Brain Settings for live LLM generation).',
  });
});

// Dedicated AI Helper Workspace: Regenerate a specific prompt with custom directive
app.post('/api/regenerate-prompt', async (req: Request, res: Response) => {
  const { promptType, agreedText, currentPrompt, adjustmentDirective, account, videoLengthSeconds, brainConfig } = req.body;
  if (!promptType || !account) {
    res.status(400).json({ error: 'Prompt type and account are required' });
    return;
  }

  const prompt = `You are an elite Instagram Prompt Engineer for "${account.handle}".
Channel Mode: "${account.mode}"
Signature Voice: "${account.signatureVoice}"
Signature Signoff: "${account.signatureSignoff}"

ORIGINAL IDEA / TOPIC: "${agreedText || 'Instagram Post Concept'}"
CURRENT CONTENT (${promptType.toUpperCase()}):
"${typeof currentPrompt === 'object' ? JSON.stringify(currentPrompt) : currentPrompt}"

USER REGENERATION DIRECTIVE / TWEAK:
"${adjustmentDirective || 'Make it punchier, more dramatic, and higher-converting'}"
${videoLengthSeconds ? `TARGET VIDEO LENGTH: ${videoLengthSeconds} seconds` : ''}

TASK:
Regenerate and elevate this specific ${promptType} based strictly on the user's tweak while preserving the channel's signature identity and voice.

Return JSON in this format:
{
  "promptType": "${promptType}",
  "updatedContent": ${promptType === 'video' ? '{"blueprint": "full updated video blueprint object with timelineCuts, speedRampingCurve, afterEffectsRecipe, renderSettings"}' : '"The regenerated text or prompt string"'},
  "changeSummary": "1-sentence summary of what was adjusted"
}`;

  try {
    const rawResponse = await callAiBrain({
      config: brainConfig,
      prompt,
    });

    const parsed = parseJsonResponse(rawResponse);
    if (parsed?.updatedContent) {
      res.json({
        success: true,
        data: parsed,
      });
      return;
    }
  } catch (error: any) {
    console.warn('Live LLM regenerate prompt failed, using procedural regeneration:', error.message || error);
  }

  // Procedural regenerate
  const proceduralPackage = generateProceduralExpandedPackage(
    agreedText || 'Instagram Post',
    account,
    videoLengthSeconds || 9,
    '4:5',
    adjustmentDirective
  );

  let updatedContent: any = '';
  if (promptType === 'image') updatedContent = proceduralPackage.imagePrompt;
  else if (promptType === 'caption') updatedContent = proceduralPackage.caption;
  else if (promptType === 'video') updatedContent = proceduralPackage.videoBlueprint;
  else if (promptType === 'hacks') updatedContent = proceduralPackage.hacksAndTricks;

  res.json({
    success: true,
    data: {
      promptType,
      updatedContent,
      changeSummary: `Refined based on directive: "${adjustmentDirective || 'channel signature'}"`,
    },
  });
});

// Configure Vite middleware in development or serve static in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AlgoGhost server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
