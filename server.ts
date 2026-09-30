import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

app.use(express.json({ limit: '50mb' }));

// Server-side Gemini API client initialization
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
    model: 'gemini-3.8-flash',
  });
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

    const prompt = `You are an elite Instagram viral trend researcher.
The user wants to create an Instagram post/reel in the mode/vibe: "${modeQuery}".

Provide an actionable, beginner-friendly Trend Hunting Guide for Instagram.
The user will be instructed on what to search on Instagram Explore right now to find winning inspiration.

Return JSON format:
{
  "modeName": "e.g. Sad & Lonely / Midnight Introspection",
  "vibeTag": "sad_lonely | colorful_happy | fitness_hustle | calm_minimalist | custom",
  "themeColor": "#38bdf8",
  "whyItWorksOnExplore": "1-sentence explanation of why this vibe triggers Instagram dwell time and DM shares.",
  "instagramSearchKeywords": [
    "night walk 3am aesthetic",
    "silent thoughts POV",
    "deep psychological truths"
  ],
  "audioSoundSearch": [
    "Slowed + Reverb Lo-fi with ↗️ trending icon",
    "Moody cinematic piano with vinyl crackle"
  ],
  "topHookPatterns": [
    "The 3 hard truths about solitude no one warned you about...",
    "POV: It's 3:00 AM and you realize why you stopped reaching out...",
    "Why deep thinkers end up the loneliest in crowded rooms."
  ],
  "guidedMissionQuestions": [
    "Search one of the keywords above on Instagram Explore tab.",
    "Look for Reels with over 50k likes that use a minimal typography layout.",
    "Notice the sound name (check for the small trending arrow next to the audio)."
  ],
  "suggestedTopic": "A ready-to-use viral topic if the user wants instant inspiration",
  "suggestedAudioName": "Solitude at Dawn (Slowed + Reverb)"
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

    const systemPrompt = `You are the master viral Instagram growth architect and elite prompt engineer specializing in Persian (Farsi) social media dominance and explore-algorithm hacking.
Your goal is to engineer complete, high-converting Instagram content packages that capture 100% of audience attention in 0-1.5 seconds, sustain 100% watch-time, trigger viral comment/save loops, and provide production-ready assets for Photoshop and After Effects.

Audience and Language Rules:
1. PRIMARY LANGUAGE: Persian (Farsi). Fluent, modern, culturally resonant, deeply psychological, native phrasing (not robotic translation).
2. SECONDARY LANGUAGE: Minimal English translation. Clean, aesthetic, minimal typography line (e.g. 1 short subtitle line or poetic kicker).
3. SIGNATURE VOICE & TONE: Maintain strict consistency with the selected persona and signature signoff: "${signatureSignoff}".
4. INSTAGRAM ALGORITHM DARK ART: Include specific triggers for 0-1.5s stop-rate hook, curiosity gaps, comment loop CTA ("Save this", "Comment X to receive Y"), and explore SEO keywords.
5. AFTER EFFECTS & PHOTOSHOP BLUEPRINT: Provide exact layer breakdown and subtle animation instructions for After Effects (e.g. 2.5D parallax, dust particles, slow camera zoom, speed ramping).
6. AUDIO VIBE: Recommend a copyright-free music vibe, BPM, mood, and search term for YouTube Audio Library / Pixabay.

Persona: ${personaName} (${personaId})
Description: ${personaDescription}
Signature Tone: ${signatureTone}
Aspect Ratio: ${aspectRatio || '4:5'}
Format: ${contentType || 'reel'}
`;

    const prompt = `Topic: "${topic}"
Target Audience: ${targetAudience || 'Persian youth & social media audience'}
Additional notes: ${extraInstructions || 'Maximize virality and exploration potential'}

Generate a JSON object matching this exact structure:
{
  "hookPersian": "Explosive, pattern-interrupt hook in Persian (max 12 words)",
  "hookEnglish": "Minimal aesthetic English translation of hook (max 8 words)",
  "bodyPersian": "Main caption or script in Persian with high retention formatting, line breaks, and psychological hooks",
  "bodyEnglish": "Clean, minimal English summary or key takeaway",
  "trendyEnglishCaption": "Ultra-trendy, high-converting English caption with a viral scroll-stopping 1st line, spacing, curiosity hooks, and strong CTA",
  "signatureSignoff": "${signatureSignoff || '— ثبت در بایگانی ذهن | Archived in the mind.'}",
  "carouselSlides": [
    {
      "slideNumber": 1,
      "headlinePersian": "Slide 1 headline",
      "headlineEnglish": "Slide 1 English",
      "bodyPersian": "Slide 1 body",
      "visualCue": "Visual layout cue"
    }
  ],
  "visualPrompt": "Comprehensive Midjourney / Gemini Image prompt in English with subject, composition, cinematic lighting, color palette, camera lens (e.g. 35mm f/1.4), texture, and mood for ${aspectRatio}",
  "afterEffectsBlueprint": {
    "photoshopPrep": "How to cut out and prep layers in Photoshop (subject cutout, background content-aware fill, text layer, atmospheric smoke)",
    "layerStack": ["Background plate (defocused)", "Ambient atmospheric dust/fog", "Subject cutout (2.5D Z-axis)", "Kinetic Persian typography", "Grain & LUT adjustment"],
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
    "trackNameVibe": "e.g. Cyberpunk Melancholy / Neo-Classical Lo-Fi / Dark Phonk Drive",
    "genre": "Ambient / Phonk / Synthwave / Lo-Fi / Cinematic",
    "bpm": 118,
    "copyrightFreeSource": "YouTube Audio Library / Pixabay / Free Music Archive",
    "searchQuery": "Search keyword for royalty-free library",
    "dropTiming": "Drop at 0:02.3s synced with Persian punchline cut",
    "audioVibePrompt": "Detailed AI music generation prompt for Lyria / Suno"
  },
  "algorithmHaunt": {
    "stopRateHookScore": 96,
    "retentionTactic": "Curiosity gap at 3 seconds + seamless looping transition",
    "commentLoopCTA": "Call to action that forces users to comment a keyword or debate",
    "saveTrigger": "Reason why the user will bookmark this post immediately",
    "shareTrigger": "Emotional trigger that makes users forward to close friends",
    "fastPacedCutPacing": "Cut every 0.9s with visual zoom-in punches and swoosh SFX",
    "hiddenSeoKeywords": ["رشد پیج", "اکسپلور اینستاگرام", "ترفند هوش مصنوعی", "تولید محتوا", "viral reel", "instagram growth"],
    "hashtagTiers": {
      "broadExplore": ["#اکسپلور", "#اینستاگرام", "#explore", "#trending", "#viral"],
      "nichePersian": ["#محتوا", "#ایران", "#ذهنیت_موفق", "#روانشناسی_فردی"],
      "lowCompetition": ["#تکنیک_رشد", "#هوش_مصنوعی_ویدیو", "#ایده_پست"],
      "signatureBrand": ["#AlgoGhost", "#VibeEngine"]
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

    const prompt = `Create 3 master-level AI prompts that the user can copy-paste directly into Gemini 3 Pro, Claude, or Midjourney to produce viral Instagram content for a Persian audience.
Topic: "${topic || 'Self-improvement & Dark Truths'}"
Persona: ${personaName}
Tone: ${signatureTone}
Goal: ${goal || 'Viral Explore Page Growth'}

Format response as JSON:
{
  "geminiPostWriterPrompt": "Full system instruction + user prompt for Gemini Pro to write 7 days of daily bilingual Persian posts with exact signature voice",
  "midjourneyVisualPrompt": "Ultimate visual generation prompt for Midjourney v6 / Gemini Image with camera lens, lighting, aspect ratio, color palette",
  "afterEffectsDirectorPrompt": "Prompt for an AI video / motion director detailing scene-by-scene camera movements, keyframe transitions, and text animations",
  "commentAutomationPrompt": "Prompt to generate high-converting ManyChat / DM autoresponder reply that gives viewers the promised freebie/guide"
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
4. Composition for Typography: Leave deliberate clean negative space in the upper or lower third specifically reserved for Persian and minimal English typography overlays.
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
    "Negative space: Allocated top 30% for Persian title overlay"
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

    const prompt = `Create an Instagram daily growth routine schedule for persona "${personaName}" with tone "${signatureTone}" and signature signoff "${signatureSignoff}" in niche "${niche}".
Provide 4 distinct daily touchpoints:
1. 08:30 Morning Awakener (Story / Question / Vibe check)
2. 13:30 Midday Carousel / Value Bomb (Carousel / Save magnet)
3. 19:45 Prime-time Explore Reel (High-speed viral motion reel)
4. 23:00 Late-night Deep Thought (Signature reflection & comment trap)

Return JSON format:
{
  "routineName": "The Daily Dominance Protocol",
  "signatureTone": "${signatureTone}",
  "slots": [
    {
      "time": "08:30 AM",
      "format": "Interactive Story & Poll",
      "objective": "High early-morning tap-through rate & algorithm warmup",
      "hookPersian": "Persian hook",
      "hookEnglish": "English subtitle",
      "actionPlan": "What to do in 3 bullet points"
    },
    {
      "time": "13:30 PM",
      "format": "4:5 Carousel (5-7 Slides)",
      "objective": "Maximize bookmarks & saves (Explore rank booster)",
      "hookPersian": "Persian hook",
      "hookEnglish": "English subtitle",
      "actionPlan": "What to do in 3 bullet points"
    },
    {
      "time": "19:45 PM",
      "format": "9:16 Fast-Paced Reel (8-12s)",
      "objective": "High-velocity Explore Page intrusion",
      "hookPersian": "Persian hook",
      "hookEnglish": "English subtitle",
      "actionPlan": "What to do in 3 bullet points"
    },
    {
      "time": "23:00 PM",
      "format": "Single Image / Moody Loop & Signature Signoff",
      "objective": "Deep emotional resonance, DM shares & community bonding",
      "hookPersian": "Persian hook",
      "hookEnglish": "English subtitle",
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
Compare how this topic is handled across these 6 distinct persona pages:
1. "Dark & Lonely" (شب‌گرد / افکار شبانه - Melancholy, rainy streets, midnight existentialism)
2. "Colorful & Happy" (انرژی مثبت / دوپامین - Vibrant pastel, wholesome humor, uplifting dopamine)
3. "Energetic Fitness" (اراده آهنین / بدنسازی - Raw discipline, sweat, relentless grind, brutal truths)
4. "Calm Minimalist" (آرامش مینیمال / ذهن آرام - Zen, Japanese wabi-sabi, clean architecture, slow living)
5. "The Rebels" (یاغی / سنت‌شکن - Anti-system, contrarian takes, raw unfiltered realities)
6. "The Dreamers" (رویاپرداز / جهان‌های موازی - Cosmic fantasy, surreal visuals, boundless wonder)

Return JSON with an array of all 6 personas:
{
  "topic": "${topic}",
  "results": [
    {
      "personaId": "dark_lonely",
      "personaName": "Dark & Lonely",
      "persianHook": "Hook in Persian",
      "englishSubtitle": "English hook",
      "visualStyle": "Visual aesthetic",
      "musicVibe": "Audio mood & BPM",
      "predictedExploreScore": 94,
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
