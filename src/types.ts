export type AspectRatio = '4:5' | '9:16' | '1:1';
export type ContentType = 'reel' | 'carousel' | 'single';
export type BrainProvider = 'gemini' | 'openai' | 'claude' | 'groq';

export interface BrainConfig {
  provider: BrainProvider;
  model: string;
  customApiKey?: string;
}

export interface Persona {
  id: string;
  name: string;
  persianTitle: string; // Retained for backwards compatibility, contains English subtitle
  tagline: string;
  description: string;
  signatureTone: string;
  defaultSignoff: string;
  visualStyle: string;
  accentColor: string;
  badgeClass: string;
  glowClass: string;
  soundGenre: string;
  typicalBPM: string;
  afterEffectsStyle: string;
  sampleTopics: string[];
}

export interface CarouselSlide {
  slideNumber: number;
  headlinePersian: string;
  headlineEnglish: string;
  bodyPersian: string;
  bodyEnglish?: string;
  visualCue: string;
}

export interface AfterEffectsBlueprint {
  photoshopPrep: string;
  layerStack: string[];
  animationSteps: string[];
  speedRamping: string;
  renderSettings: string;
}

export interface SoundDesign {
  trackNameVibe: string;
  genre: string;
  bpm: number;
  copyrightFreeSource: string;
  searchQuery: string;
  dropTiming: string;
  audioVibePrompt: string;
}

export interface HashtagTiers {
  broadExplore: string[];
  nichePersian: string[];
  lowCompetition: string[];
  signatureBrand: string[];
}

export interface AlgorithmHaunt {
  stopRateHookScore: number;
  retentionTactic: string;
  commentLoopCTA: string;
  saveTrigger: string;
  shareTrigger: string;
  fastPacedCutPacing: string;
  hiddenSeoKeywords: string[];
  hashtagTiers: HashtagTiers;
}

export interface RepostSnippetPlan {
  bestSnippetTimestamp: string;
  remixHookVariation: string;
  repostAngle: string;
}

export interface AccountProfile {
  id: string;
  handle: string;
  name: string;
  mode: string;
  themeColor: string;
  followers: number;
  reactionsCount?: number; // How many reactions the posts created here got
  postsCount: number;
  streak: number;
  signatureVoice: string;
  signatureSignoff: string;
  targetAudience: string;
  pinnedHashtags?: string[];
  customVisualNotes?: string;
}

export interface BrainstormedIdea {
  id: string;
  title: string;
  hookText: string;
  format: string;
  narrativeAngle: string;
  whyItWorks: string;
  clientOrGrowthOutcome: string;
  suggestedAudioQuery: string;
}

export interface BrainstormResult {
  channelAgentSummary: string;
  searchGuidance: {
    recommendedKeywords: string[];
    whatToLookFor: string;
  };
  ideas: BrainstormedIdea[];
}

export interface VideoCut {
  timeframe: string;
  scene: string;
  speed: string;
  camera: string;
}

export interface VideoBlueprintData {
  targetLengthSeconds: number;
  timelineCuts: VideoCut[];
  afterEffectsRecipe: string;
  speedRampingCurve: string;
  audioDropMarker: string;
  renderSettings: string;
}

export interface GrowthHackItem {
  name: string;
  category: string;
  instruction: string;
  whyItWorks: string;
}

export interface SeoTrendPromptResult {
  searchPrompt: string;
  targetKeywords: string[];
  exploreGuidance: string;
  organizedTags: string[];
}

export interface ThumbnailCaptionInfoResult {
  thumbnailPrompt: string;
  caption: string;
  postInfoNotes: string;
}

export interface SoundRecommendationResult {
  musicType: string;
  trackMood: string;
  bpm: number;
  searchQuery: string;
  trendingAudioTrick: string;
}

export interface ExpandedIdeaPackage {
  agreedText: string;
  // Result 1: Prompt for searching for SEO based on topic & analysis + organized tags
  seoTrendPrompt: SeoTrendPromptResult;
  // Result 2: Prompt for image generation
  imagePrompt: string;
  imageDirectorNotes: string;
  // Result 3: Prompt for thumbnail, caption, and info
  thumbnailCaptionInfo: ThumbnailCaptionInfoResult;
  caption: string;
  // Result 4: JSON prompt for video generation
  videoBlueprint: VideoBlueprintData;
  // Result 5: No copyright music type / idea matching the mood
  soundRecommendation: SoundRecommendationResult;
  hacksAndTricks?: GrowthHackItem[];
  organizedHashtags?: {
    broadExplore: string[];
    nicheIndustry: string[];
    lowCompetition: string[];
    signatureBrand: string[];
  };
}

export type PostStatus = 'posted' | 'draft';

export interface CreatorPostItem {
  id: string;
  accountId: string;
  status: PostStatus;
  postTitle: string;
  createdDate: string;
  postedDate?: string;
  format?: string;
  caption?: string;
  imagePrompt?: string;
  thumbnailPrompt?: string;
  videoJson?: string;
  audioQuery?: string;
  tags?: string[];
  views: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  watchTimeSeconds?: number;
  retentionRate?: number;
  notes?: string;
  screenshotPreviews?: string[];
}

export interface LoggedPostInsight {
  id: string;
  accountId: string;
  status?: PostStatus;
  postTitle: string;
  createdDate?: string;
  postDate: string;
  postedDate?: string;
  format?: string;
  caption?: string;
  imagePrompt?: string;
  thumbnailPrompt?: string;
  videoJson?: string;
  audioQuery?: string;
  tags?: string[];
  views: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  watchTimeSeconds?: number;
  retentionRate?: number;
  notes?: string;
  screenshotPreviews?: string[];
}

export interface InsightExtractionResult {
  postTitle: string;
  views: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  watchTimeSeconds: number;
  retentionRate: number;
  notes: string;
}

export interface TrendGuideData {
  modeName: string;
  vibeTag: string;
  themeColor: string;
  whyItWorksOnExplore: string;
  instagramSearchKeywords: string[];
  audioSoundSearch: string[];
  topHookPatterns: string[];
  guidedMissionQuestions: string[];
  suggestedTopic: string;
  suggestedAudioName: string;
}

export interface RefinedPromptData {
  refinedPrompt: string;
  refinementNotes: string[];
  cameraSpecs: {
    camera: string;
    lens: string;
    aperture: string;
    lighting: string;
    filmStock: string;
  };
  negativePrompt: string;
  photoshopLayeringTip: string;
}

export interface PostPackage {
  id: string;
  timestamp: number;
  topic: string;
  personaId: string;
  aspectRatio: AspectRatio;
  contentType: ContentType;
  hookPersian: string;
  hookEnglish: string;
  bodyPersian: string;
  bodyEnglish: string;
  trendyEnglishCaption?: string;
  signatureSignoff: string;
  carouselSlides: CarouselSlide[];
  visualPrompt: string;
  refinedPromptData?: RefinedPromptData;
  afterEffectsBlueprint: AfterEffectsBlueprint;
  soundDesign: SoundDesign;
  algorithmHaunt: AlgorithmHaunt;
  repostSnippetPlan: RepostSnippetPlan;
}

export interface RoutineSlot {
  time: string;
  format: string;
  objective: string;
  hookPersian: string;
  hookEnglish: string;
  actionPlan: string[];
}

export interface DailyRoutine {
  personaId: string;
  personaName: string;
  signatureTone: string;
  signatureSignoff: string;
  routineName: string;
  slots: RoutineSlot[];
}

export interface PromptBlueprint {
  geminiPostWriterPrompt: string;
  midjourneyVisualPrompt: string;
  afterEffectsDirectorPrompt: string;
  commentAutomationPrompt: string;
}

export interface PersonaBattleItem {
  personaId: string;
  personaName: string;
  persianHook: string;
  englishSubtitle: string;
  visualStyle: string;
  musicVibe: string;
  predictedExploreScore: number;
  whyItVirals: string;
}

export interface PersonaBattleResult {
  topic: string;
  results: PersonaBattleItem[];
}
