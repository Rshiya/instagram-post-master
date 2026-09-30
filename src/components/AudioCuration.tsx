import React, { useState, useRef } from 'react';
import { PostPackage, Persona } from '../types';
import { ROYALTY_FREE_TRACKS, RoyaltyFreeMusicTrack } from '../data/trendingFormats';
import { Music, Play, Pause, ShieldCheck, Copy, Check, Sparkles, Volume2 } from 'lucide-react';

interface AudioCurationProps {
  post: PostPackage | null;
  activePersona: Persona;
}

export const AudioCuration: React.FC<AudioCurationProps> = ({ post, activePersona }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playingTrackTitle, setPlayingTrackTitle] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorIntervalRef = useRef<number | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const playSynthesizedBeat = (track: RoyaltyFreeMusicTrack) => {
    stopSynthesizedBeat();

    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      const tempo = track.bpm;
      const intervalMs = (60 / tempo) * 1000;

      let step = 0;
      const playStep = () => {
        if (!ctx || ctx.state === 'closed') return;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        const isKick = step % 4 === 0;
        const isSnare = step % 4 === 2;

        if (isKick) {
          osc.frequency.setValueAtTime(120, now);
          osc.frequency.exponentialRampToValueAtTime(38, now + 0.18);
          gain.gain.setValueAtTime(0.4, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        } else if (isSnare) {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.exponentialRampToValueAtTime(80, now + 0.12);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(320, now);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.005, now + 0.08);
        }

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);

        step++;
      };

      playStep();
      oscillatorIntervalRef.current = window.setInterval(playStep, intervalMs / 2);

      setIsPlaying(true);
      setPlayingTrackTitle(track.title);
    } catch (e) {
      console.warn('AudioContext failed:', e);
    }
  };

  const stopSynthesizedBeat = () => {
    if (oscillatorIntervalRef.current) {
      clearInterval(oscillatorIntervalRef.current);
      oscillatorIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
    setPlayingTrackTitle(null);
  };

  const personaTracks = ROYALTY_FREE_TRACKS.filter((t) => t.vibeTag === activePersona.id);
  const otherTracks = ROYALTY_FREE_TRACKS.filter((t) => t.vibeTag !== activePersona.id);
  const allTracks = [...personaTracks, ...otherTracks];

  return (
    <div className="space-y-8">
      {/* Intro Banner */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-emerald-400 font-semibold">ZERO_COPYRIGHT_AUDIO_VAULT</span>
              <span aria-hidden="true">·</span>
              <span>100% Monetizable & Explore Safe</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Copyright-Free Audio Curation & Beat Synchronization
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              Instagram suppresses or silences videos that trigger copyright strikes. Every track here is pre-cleared for monetization, commercial brand growth, and viral Explore reach.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-800/60">
              <ShieldCheck className="w-4 h-4" />
              <span>Zero-Mute Guarantee</span>
            </span>
          </div>
        </div>
      </div>

      {/* Current Post Sound Design Spec if generated */}
      {post && (
        <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-neutral-100">
                Custom Sound Blueprint for Current Post: {post.topic}
              </h3>
            </div>
            <span className="text-xs font-mono text-rose-400 font-bold">
              {post.soundDesign.bpm} BPM
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2">
              <span className="text-[11px] text-neutral-500 font-mono block">TRACK_NAME_VIBE</span>
              <h4 className="text-sm font-bold text-neutral-100 font-mono">
                {post.soundDesign.trackNameVibe}
              </h4>
              <p className="text-xs text-neutral-400">
                Genre: <strong className="text-neutral-300">{post.soundDesign.genre}</strong>
              </p>
            </div>

            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2">
              <span className="text-[11px] text-neutral-500 font-mono block">DROP_SYNCHRONIZATION</span>
              <h4 className="text-sm font-bold text-neutral-100">
                Beat Drop Cue (Impact Marker)
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {post.soundDesign.dropTiming}
              </p>
            </div>

            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[11px] text-neutral-500 font-mono block">SEARCH_QUERY</span>
                <p className="text-xs font-mono text-sky-400 truncate mt-1">
                  {post.soundDesign.searchQuery}
                </p>
              </div>
              <button
                onClick={() => handleCopy(post.soundDesign.searchQuery, 'current_search')}
                className="w-full py-1.5 text-xs bg-neutral-900 hover:bg-neutral-800 text-neutral-200 rounded border border-neutral-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedKey === 'current_search' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Search Query</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Royalty-Free Track Library */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
            <Music className="w-4 h-4 text-sky-400" />
            <span>Curated Royalty-Free Track Vault</span>
          </h3>
          <span className="text-xs text-neutral-400 font-mono">
            {allTracks.length} TRACKS_INDEXED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allTracks.map((track, idx) => {
            const isThisPlaying = isPlaying && playingTrackTitle === track.title;
            const isPersonaMatch = track.vibeTag === activePersona.id;

            return (
              <div
                key={idx}
                className={`bg-neutral-900/60 p-5 rounded-xl border transition-all ${
                  isPersonaMatch
                    ? 'border-neutral-700 shadow-md shadow-neutral-950/60'
                    : 'border-neutral-800/80 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-neutral-100 font-mono tracking-tight">
                        {track.title}
                      </h4>
                      {isPersonaMatch && (
                        <span className="text-[10px] text-rose-400 bg-rose-950/60 border border-rose-800/60 px-2 py-0.5 rounded font-mono">
                          {activePersona.name} Match
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {track.artist} · <span className="font-mono text-neutral-300">{track.genre}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (isThisPlaying) {
                        stopSynthesizedBeat();
                      } else {
                        playSynthesizedBeat(track);
                      }
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isThisPlaying
                        ? 'bg-rose-500 text-neutral-950 animate-pulse'
                        : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                    }`}
                    title={isThisPlaying ? 'Stop playback' : 'Play synthesized beat preview'}
                  >
                    {isThisPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-neutral-950 p-2.5 rounded-lg border border-neutral-850 text-xs mb-3">
                  <div>
                    <span className="text-[10px] text-neutral-500 block font-mono">TEMPO:</span>
                    <span className="font-bold text-neutral-200 font-mono">{track.bpm} BPM</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 block">MOOD:</span>
                    <span className="text-neutral-300 text-[11px] truncate block">{track.mood}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 block">LICENSE:</span>
                    <span className="text-emerald-400 font-mono text-[10px] truncate block">YouTube / CC0 Safe</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-neutral-850">
                  <span className="text-[11px] font-mono text-neutral-400 truncate">
                    {track.searchQuery}
                  </span>
                  <button
                    onClick={() => handleCopy(track.searchQuery, `track_${idx}`)}
                    className="text-xs text-neutral-300 hover:text-neutral-100 flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {copiedKey === `track_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Copy Search</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
