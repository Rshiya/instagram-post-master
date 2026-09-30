export type AspectRatio = '4:5' | '9:16' | '1:1';
export type ContentType = 'reel' | 'carousel' | 'single';

export interface Persona {
  id: string;
  name: string;
  persianTitle: string;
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
  postsCount: number;
  streak: number;
  signatureVoice: string;
  signatureSignoff: string;
  targetAudience: string;
}

export interface LoggedPostInsight {
  id: string;
  accountId: string;
  postTitle: string;
  postDate: string;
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
