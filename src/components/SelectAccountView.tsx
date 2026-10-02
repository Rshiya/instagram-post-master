import React from 'react';
import { AccountProfile } from '../types';
import { Plus, ArrowRight, Settings, Users, Eye, Sparkles } from 'lucide-react';

interface SelectAccountViewProps {
  accounts: AccountProfile[];
  onSelectAccount: (account: AccountProfile) => void;
  onOpenAddPage: () => void;
  onOpenPageSettings: (account: AccountProfile) => void;
}

export const SelectAccountView: React.FC<SelectAccountViewProps> = ({
  accounts,
  onSelectAccount,
  onOpenAddPage,
  onOpenPageSettings,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-[11px] font-mono text-[#3B82F6] uppercase tracking-wider font-bold bg-[#151D2A] px-3 py-1 rounded-full border border-[#243144]">
          Instagram Growth Workspaces
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Select the account you want to grow today
        </h1>
        <p className="text-xs sm:text-sm text-[#8C9CB2] leading-relaxed">
          Choose a connected page to enter its dedicated Idea Center, or add a new channel with our beginner-friendly setup.
        </p>
      </div>

      {/* Recommended to Add Page Info Banner (Beginner Friendly) */}
      <div className="bg-[#151D2A] border border-[#243144] hover:border-[#3B82F6] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B0F17] border border-[#243144] flex items-center justify-center text-[#3B82F6] shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-left space-y-0.5">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <span>Recommended: Add Your Page Info</span>
              <span className="text-[10px] font-mono bg-[#0B0F17] text-[#3B82F6] px-2 py-0.5 rounded border border-[#243144]">
                Beginner Friendly
              </span>
            </h4>
            <p className="text-xs text-[#8C9CB2]">
              Set your ID, followers, signature style, core idea & target audience so the AI generates custom SEO & media prompts tailored to your account.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenAddPage}
          className="px-4 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Add Page Info</span>
        </button>
      </div>

      {/* Grid of Accounts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="bg-[#151D2A] border border-[#243144] hover:border-[#3B82F6] rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all group shadow-lg"
          >
            <div className="space-y-3">
              {/* Top row */}
              <div className="flex items-center justify-between gap-2 border-b border-[#243144] pb-3">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#3B82F6] transition-colors">
                    {acc.name}
                  </h3>
                  <span className="text-xs font-mono text-[#3B82F6]">
                    {acc.handle}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-[#8C9CB2] bg-[#0B0F17] px-2.5 py-1 rounded-lg border border-[#243144]">
                  {acc.mode}
                </span>
              </div>

              {/* Signature style */}
              <div className="space-y-1 text-xs">
                <span className="text-[10px] font-mono text-[#8C9CB2] uppercase block">
                  Signature Style:
                </span>
                <p className="text-xs text-[#8C9CB2] leading-relaxed line-clamp-2">
                  {acc.signatureVoice}
                </p>
              </div>

              {/* Locked signoff */}
              <div className="bg-[#0B0F17] p-2.5 rounded-xl border border-[#243144] text-[11px] text-[#8C9CB2] italic">
                "{acc.signatureSignoff}"
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
                <div className="bg-[#0B0F17] p-2 rounded-lg border border-[#243144] text-center">
                  <span className="text-[10px] text-[#8C9CB2] uppercase block">Followers</span>
                  <span className="text-sm font-bold text-white">
                    {(acc.followers || 0).toLocaleString()}
                  </span>
                </div>

                <div className="bg-[#0B0F17] p-2 rounded-lg border border-[#243144] text-center">
                  <span className="text-[10px] text-[#8C9CB2] uppercase block">Reactions</span>
                  <span className="text-sm font-bold text-[#3B82F6]">
                    {((acc.reactionsCount || 0)).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-[#243144]">
              <button
                type="button"
                onClick={() => onSelectAccount(acc)}
                className="w-full sm:flex-1 py-2.5 px-4 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open Idea Center</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenPageSettings(acc)}
                className="w-full sm:w-auto px-3.5 py-2.5 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] hover:border-[#3B82F6] rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title="Edit Page Settings"
              >
                <Settings className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>Edit Page Settings</span>
              </button>
            </div>
          </div>
        ))}

        {/* Add New Page Card */}
        <div
          onClick={onOpenAddPage}
          className="bg-[#151D2A]/60 border-2 border-dashed border-[#243144] hover:border-[#3B82F6] rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 transition-all cursor-pointer group min-h-[260px]"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#0B0F17] border border-[#243144] group-hover:border-[#3B82F6] flex items-center justify-center text-[#3B82F6] transition-transform group-hover:scale-110">
            <Plus className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-bold text-white group-hover:text-[#3B82F6] transition-colors">
              Add Another Instagram Page
            </h4>
            <p className="text-xs text-[#8C9CB2] max-w-xs mt-1">
              Connect a new niche page with beginner-friendly presets for instant prompt generation.
            </p>
          </div>
          <button
            type="button"
            className="px-4 py-2 bg-[#0B0F17] text-white border border-[#243144] group-hover:border-[#3B82F6] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>+ Add New Page</span>
          </button>
        </div>
      </div>
    </div>
  );
};
