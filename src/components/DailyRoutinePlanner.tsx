import React, { useState } from 'react';
import { Persona, DailyRoutine } from '../types';
import { generateDailyRoutineApi } from '../services/api';
import { Calendar, Clock, Copy, Check, RefreshCw, ShieldCheck } from 'lucide-react';

interface DailyRoutinePlannerProps {
  activePersona: Persona;
  routine: DailyRoutine | null;
  setRoutine: (routine: DailyRoutine) => void;
}

export const DailyRoutinePlanner: React.FC<DailyRoutinePlannerProps> = ({
  activePersona,
  routine,
  setRoutine,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [niche, setNiche] = useState('Personal growth, psychology, and nocturnal contemplation');

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleGenerateRoutine = async () => {
    setIsLoading(true);
    try {
      const result = await generateDailyRoutineApi(activePersona, niche);
      setRoutine(result);
    } catch (err) {
      console.error('Routine generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (!routine) {
      handleGenerateRoutine();
    }
  }, [activePersona]);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="text-amber-400 font-semibold">DAILY_DOMINANCE_PROTOCOL</span>
              <span aria-hidden="true">·</span>
              <span>24/7 Signature Voice Continuity</span>
            </div>
            <h2 className="text-xl font-bold text-neutral-100 tracking-tight">
              Daily Publishing Routine & Signature Continuity Protocol
            </h2>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              Algorithmic authority requires unbroken posting cadence and unmistakable signature tone. These 4 daily time-blocks trigger early morning engagement, midday saves, prime-time explore intrusion, and late-night connection.
            </p>
          </div>

          <button
            onClick={handleGenerateRoutine}
            disabled={isLoading}
            className="px-4 py-2 text-xs font-bold bg-neutral-800 hover:bg-neutral-700 text-neutral-100 rounded-xl border border-neutral-700 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50 shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Regenerate with Gemini</span>
          </button>
        </div>

        {/* Signature Lock Bar */}
        <div className="mt-4 pt-3 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
          <div className="flex items-center gap-2 text-neutral-300">
            <span className="text-neutral-500 font-mono text-[11px]">ACTIVE_SIGNATURE_TONE:</span>
            <strong className="text-rose-400">{activePersona.signatureTone}</strong>
          </div>
          <div className="flex items-center gap-2 text-neutral-400 italic font-persian" dir="rtl">
            <span className="text-neutral-500 font-sans" dir="ltr">Permanent Signoff:</span>
            <span className="text-neutral-200 font-medium">"{activePersona.defaultSignoff}"</span>
          </div>
        </div>
      </div>

      {/* Routine Slots Grid */}
      {routine && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-rose-400" />
              <span>4 Golden Daily Slots for Maximum Account Velocity</span>
            </h3>
            <button
              onClick={() => handleCopy(JSON.stringify(routine, null, 2), 'all_routine')}
              className="text-xs text-neutral-400 hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
            >
              {copiedKey === 'all_routine' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Full Schedule</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {routine.slots.map((slot, idx) => (
              <div
                key={idx}
                className="bg-neutral-900/60 p-5 rounded-xl border border-neutral-800 space-y-4 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Time & Format */}
                  <div className="flex items-center justify-between border-b border-neutral-850 pb-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-400" />
                      <span className="text-sm font-bold font-mono text-neutral-100">{slot.time}</span>
                    </div>
                    <span className="text-xs text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-900/60 font-mono">
                      {slot.format}
                    </span>
                  </div>

                  {/* Objective */}
                  <div className="pt-2 text-xs text-neutral-400">
                    🎯 <strong className="text-neutral-300">Objective:</strong> {slot.objective}
                  </div>

                  {/* Bilingual Hook */}
                  <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-850 space-y-1.5 my-3">
                    <div className="text-xs font-bold text-neutral-100 font-persian text-right leading-relaxed" dir="rtl">
                      {slot.hookPersian}
                    </div>
                    <div className="text-[11px] text-neutral-400 font-english italic text-left" dir="ltr">
                      "{slot.hookEnglish}"
                    </div>
                  </div>

                  {/* Action Plan */}
                  <div className="space-y-1 text-xs text-neutral-300">
                    <span className="text-[11px] text-neutral-500 block mb-1 font-mono uppercase">
                      Action Checklist:
                    </span>
                    {slot.actionPlan.map((action, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-1.5 text-neutral-300">
                        <span className="text-rose-400 font-bold">·</span>
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Copy */}
                <div className="pt-3 border-t border-neutral-850 flex items-center justify-between text-xs text-neutral-400">
                  <span className="text-[10px] font-mono text-emerald-400">SIGNATURE_MAINTAINED</span>
                  <button
                    onClick={() =>
                      handleCopy(
                        `${slot.time} - ${slot.format}\n${slot.hookPersian}\n${slot.hookEnglish}\n${slot.actionPlan.join('\n')}`,
                        `slot_${idx}`
                      )
                    }
                    className="text-neutral-300 hover:text-neutral-100 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === `slot_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>Copy Slot</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
