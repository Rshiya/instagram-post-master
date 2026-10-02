export interface TrendingFormat {
  id: string;
  name: string;
  persianName: string;
  hookStructure: string;
  idealCutPacing: string;
  retentionFormula: string;
  audioRecommendation: string;
  afterEffectsTip: string;
}

export const TRENDING_FORMATS: TrendingFormat[] = [
  {
    id: 'hard_truth',
    name: 'The 3 Unspoken Truths',
    persianName: '3 Hard Truths No Agency Will Tell You',
    hookStructure: 'If you do not master these 3 architecture rules today, your website will be invisible in 2026 AI search...',
    idealCutPacing: 'Cut every 0.9s. Subtitle changes word-by-word with punchy color highlight.',
    retentionFormula: 'Place the most shocking truth at #3 to force 100% video completion.',
    audioRecommendation: 'Dark Phonk or cinematic low rumble (BPM: 124)',
    afterEffectsTip: 'Fast camera shake on each numbered point with bass drop synchronization.',
  },
  {
    id: 'pov_silent',
    name: 'POV High-Agency Craftsmanship',
    persianName: 'POV: Deep Work & High-Agency Execution',
    hookStructure: 'POV: 2:00 AM, the luxury conduit wiring matches the clean code architecture, and the client site goes live...',
    idealCutPacing: 'Slow 2.5D continuous push. Minimalist typography appearing quietly.',
    retentionFormula: 'Authentic craftsmanship forces viewers to share via DM to co-founders and builders.',
    audioRecommendation: 'Slowed + Reverb nostalgic piano / rain soundscape (BPM: 70)',
    afterEffectsTip: 'Add 15% Screen blend dust particles and 35mm grain to simulate analog cinema.',
  },
  {
    id: 'contrast_reversal',
    name: 'The Illusion vs Reality Reversal',
    persianName: 'Illusion vs Reality (The Conversion Truth)',
    hookStructure: 'You think your site fails because of SEO backlinks? No, it fails because of this 1 fatal design flaw...',
    idealCutPacing: 'Rapid 0.5s flash before the reveal, then calm pacing for the technical breakdown.',
    retentionFormula: 'Disrupts the viewer’s cognitive bias, making them bookmark and save to re-read.',
    audioRecommendation: 'Sudden riser SFX transitioning into deep synth bass drop (BPM: 110)',
    afterEffectsTip: 'Invert colors or sudden chromatic aberration flash on the keyword "REVERSAL".',
  },
  {
    id: 'comment_trap',
    name: 'The Freelance Inbound Magnet ("AUDIT")',
    persianName: 'High-Ticket Inbound DM Funnel',
    hookStructure: 'I could not fit the full 7-step website & AEO architecture in this Reel. Comment "AUDIT" and I will DM the PDF...',
    idealCutPacing: '12 seconds total. Rapid high-density visual flashing that requires rewatching.',
    retentionFormula: 'Every comment boosts Instagram velocity and funnels qualified business clients directly into your DMs.',
    audioRecommendation: 'Upbeat tech synthwave or rhythmic lo-fi beat (BPM: 120)',
    afterEffectsTip: 'Mock animated Instagram DM notification badge popping up at 0:08s.',
  },
];

export interface RoyaltyFreeMusicTrack {
  title: string;
  artist: string;
  source: string;
  genre: string;
  bpm: number;
  mood: string;
  vibeTag: string;
  searchQuery: string;
}

export const ROYALTY_FREE_TRACKS: RoyaltyFreeMusicTrack[] = [
  {
    title: 'Solitude at Dawn',
    artist: 'Lofi Records / Pixabay Safe',
    source: 'YouTube Audio Library (No Attribution Required)',
    genre: 'Lo-Fi / Ambient',
    bpm: 74,
    mood: 'Nostalgic, Deep, Rainy',
    vibeTag: 'dark_lonely',
    searchQuery: 'Solitude Lo-Fi Chill 74BPM copyright free',
  },
  {
    title: 'Neon Drift Phonk',
    artist: 'Infraction / Royalty Free Music',
    source: 'Pixabay Music (Commercial Safe)',
    genre: 'Drift Phonk / Dark Trap',
    bpm: 128,
    mood: 'Adrenaline, Aggressive, Relentless',
    vibeTag: 'fitness_hustle',
    searchQuery: 'Neon Drift Phonk copyright free 128 BPM',
  },
  {
    title: 'Morning Matcha & Sunlight',
    artist: 'Aesthetic Sounds / Free Music Archive',
    source: 'Free Music Archive (CC0)',
    genre: 'Neo-Classical / Minimal Piano',
    bpm: 68,
    mood: 'Peaceful, Still, Architectural',
    vibeTag: 'calm_minimalist',
    searchQuery: 'Minimalist ambient piano solo peaceful CC0',
  },
  {
    title: 'Dopamine Sunshine',
    artist: 'Bensound / Upbeat Vibes',
    source: 'YouTube Audio Library Safe',
    genre: 'Indie Acoustic Pop',
    bpm: 118,
    mood: 'Joyful, Uplifting, Warm',
    vibeTag: 'colorful_happy',
    searchQuery: 'Uplifting acoustic guitar whistle cheerful no copyright',
  },
  {
    title: 'Subversion Protocol',
    artist: 'Cyber Riot Beats',
    source: 'Pixabay Music (Creative Commons)',
    genre: 'Underground Industrial Trap',
    bpm: 98,
    mood: 'Gritty, Defiant, Contrarian',
    vibeTag: 'rebels',
    searchQuery: 'Distorted dark bass trap aggressive instrumental',
  },
  {
    title: 'Cosmic Supernova',
    artist: 'Stardust Symphony',
    source: 'YouTube Audio Library Safe',
    genre: 'Cinematic Ambient / Ethereal Synth',
    bpm: 84,
    mood: 'Visionary, Infinite, Romantic',
    vibeTag: 'dreamers',
    searchQuery: 'Space ambient ethereal synth cinematic trailer CC0',
  },
];
