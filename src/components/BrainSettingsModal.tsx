import React, { useState } from 'react';
import { BrainConfig, BrainProvider } from '../types';
import { testBrainConnectionApi } from '../services/api';
import { Cpu, Check, AlertCircle, RefreshCw, Key, Zap, ExternalLink } from 'lucide-react';

interface BrainSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  brainConfig: BrainConfig;
  onSaveBrainConfig: (config: BrainConfig) => void;
}

export const BrainSettingsModal: React.FC<BrainSettingsModalProps> = ({
  isOpen,
  onClose,
  brainConfig,
  onSaveBrainConfig,
}) => {
  const [provider, setProvider] = useState<BrainProvider>(brainConfig.provider || 'gemini');
  const [model, setModel] = useState<string>(
    brainConfig.model && brainConfig.model !== 'gemini-3.8-flash'
      ? brainConfig.model
      : 'gemini-flash-latest'
  );
  const [apiKey, setApiKey] = useState<string>(brainConfig.customApiKey || '');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleProviderChange = (p: BrainProvider) => {
    setProvider(p);
    setTestResult(null);
    if (p === 'gemini') {
      setModel('gemini-flash-latest');
    } else if (p === 'groq') {
      setModel('llama-3.3-70b-versatile');
    } else if (p === 'openai') {
      setModel('gpt-4o');
    } else if (p === 'claude') {
      setModel('claude-3-7-sonnet-20250219');
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await testBrainConnectionApi({
        provider,
        model,
        customApiKey: apiKey.trim() || undefined,
      });
      setTestResult(res);
    } catch (err: any) {
      setTestResult({ success: false, message: err.message || 'Connection failed' });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBrainConfig({
      provider,
      model,
      customApiKey: apiKey.trim() || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#243144] pb-3">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#3B82F6]" />
              <span>AI Brain & Engine Settings</span>
            </h3>
            <p className="text-xs text-[#8C9CB2]">
              Choose between Groq (Ultra-Fast), Google Gemini, OpenAI, or Claude.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C9CB2] hover:text-white text-xs font-mono cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          {/* 1. Provider Select */}
          <div className="space-y-1.5">
            <label className="block text-[#8C9CB2] font-mono">1. SELECT AI ENGINE:</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {/* GROQ */}
              <button
                type="button"
                onClick={() => handleProviderChange('groq')}
                className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-0.5 cursor-pointer ${
                  provider === 'groq'
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow'
                    : 'bg-[#0B0F17] text-[#8C9CB2] border-[#243144] hover:text-white hover:border-[#3B82F6]'
                }`}
              >
                <span className="font-bold">Groq</span>
                <span className={`text-[10px] ${provider === 'groq' ? 'text-blue-100' : 'text-[#3B82F6]'}`}>
                  Ultra-Fast LPU
                </span>
              </button>

              {/* GEMINI */}
              <button
                type="button"
                onClick={() => handleProviderChange('gemini')}
                className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-0.5 cursor-pointer ${
                  provider === 'gemini'
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow'
                    : 'bg-[#0B0F17] text-[#8C9CB2] border-[#243144] hover:text-white hover:border-[#3B82F6]'
                }`}
              >
                <span className="font-bold">Gemini</span>
                <span className={`text-[10px] ${provider === 'gemini' ? 'text-blue-100' : 'text-[#8C9CB2]'}`}>
                  Flash & Pro
                </span>
              </button>

              {/* OPENAI */}
              <button
                type="button"
                onClick={() => handleProviderChange('openai')}
                className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-0.5 cursor-pointer ${
                  provider === 'openai'
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow'
                    : 'bg-[#0B0F17] text-[#8C9CB2] border-[#243144] hover:text-white hover:border-[#3B82F6]'
                }`}
              >
                <span className="font-bold">OpenAI</span>
                <span className={`text-[10px] ${provider === 'openai' ? 'text-blue-100' : 'text-[#8C9CB2]'}`}>
                  GPT-4o
                </span>
              </button>

              {/* CLAUDE */}
              <button
                type="button"
                onClick={() => handleProviderChange('claude')}
                className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all flex flex-col items-center gap-0.5 cursor-pointer ${
                  provider === 'claude'
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow'
                    : 'bg-[#0B0F17] text-[#8C9CB2] border-[#243144] hover:text-white hover:border-[#3B82F6]'
                }`}
              >
                <span className="font-bold">Claude</span>
                <span className={`text-[10px] ${provider === 'claude' ? 'text-blue-100' : 'text-[#8C9CB2]'}`}>
                  Sonnet / Haiku
                </span>
              </button>
            </div>
          </div>

          {/* 2. Model Selection */}
          <div className="space-y-1.5">
            <label className="block text-[#8C9CB2] font-mono">2. MODEL ARCHITECTURE:</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#0B0F17] border border-[#243144] rounded-xl text-white font-mono text-xs focus:outline-none focus:border-[#3B82F6]"
            >
              {provider === 'groq' && (
                <>
                  <option value="llama-3.3-70b-versatile">
                    llama-3.3-70b-versatile (Recommended — Smartest & High Reasoning)
                  </option>
                  <option value="llama-3.1-8b-instant">
                    llama-3.1-8b-instant (Fastest — ~800 tokens/sec instant generation)
                  </option>
                  <option value="mixtral-8x7b-32768">
                    mixtral-8x7b-32768 (MoE Architecture, 32k context)
                  </option>
                  <option value="gemma2-9b-it">
                    gemma2-9b-it (Google Gemma 2 on Groq LPU)
                  </option>
                </>
              )}
              {provider === 'gemini' && (
                <>
                  <option value="gemini-flash-latest">gemini-flash-latest (Fast, Multimodal — Default)</option>
                  <option value="gemini-3.1-pro-preview">gemini-3.1-pro-preview (Gemini Pro Reasoning — Pro Plan)</option>
                  <option value="gemini-3.1-flash-lite">gemini-3.1-flash-lite (Ultra-Low Latency)</option>
                </>
              )}
              {provider === 'openai' && (
                <>
                  <option value="gpt-4o">gpt-4o (Flagship Multimodal Architecture)</option>
                  <option value="gpt-4o-mini">gpt-4o-mini (Fast & Efficient)</option>
                  <option value="o3-mini">o3-mini (Deep Algorithmic Reasoning)</option>
                </>
              )}
              {provider === 'claude' && (
                <>
                  <option value="claude-3-7-sonnet-20250219">claude-3-7-sonnet (Elite Prompt Writing & Nuance)</option>
                  <option value="claude-3-5-sonnet-20241022">claude-3-5-sonnet (High Precision Creative)</option>
                  <option value="claude-3-5-haiku-20241022">claude-3-5-haiku (Lightning Speed)</option>
                </>
              )}
            </select>
          </div>

          {/* 3. API Key Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-[#8C9CB2] font-mono">
                3. {provider.toUpperCase()} API KEY:
              </label>

              {provider === 'groq' && (
                <a
                  href="https://console.groq.com/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#3B82F6] hover:text-blue-400 flex items-center gap-1 font-mono transition-colors"
                >
                  <span>Get Free Groq Key</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}

              {provider === 'gemini' && !apiKey && (
                <span className="text-[10px] text-white font-mono bg-[#0B0F17] px-2 py-0.5 rounded border border-[#243144]">
                  Default Environment Key Active
                </span>
              )}
            </div>

            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                setTestResult(null);
              }}
              placeholder={
                provider === 'groq'
                  ? 'gsk_...'
                  : provider === 'gemini'
                  ? 'Leave empty to use default, or enter your Gemini key...'
                  : provider === 'openai'
                  ? 'sk-proj-...'
                  : 'sk-ant-...'
              }
              className="w-full px-3.5 py-2.5 bg-[#0B0F17] border border-[#243144] rounded-xl text-white font-mono text-xs placeholder-[#8C9CB2] focus:outline-none focus:border-[#3B82F6]"
            />

            {provider === 'groq' ? (
              <p className="text-[11px] text-[#8C9CB2] leading-relaxed">
                Groq offers generous free API usage on LPU hardware. Get your free key instantly at{' '}
                <a
                  href="https://console.groq.com/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3B82F6] underline"
                >
                  console.groq.com/keys
                </a>
                .
              </p>
            ) : (
              <p className="text-[10px] text-[#8C9CB2] leading-relaxed">
                Keys are stored securely in your browser's localStorage and used exclusively for prompt generation.
              </p>
            )}
          </div>

          {/* Test Connection Button & Result */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={isTesting || (provider !== 'gemini' && !apiKey)}
              className="px-4 py-2 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] hover:border-[#3B82F6] text-white rounded-xl font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isTesting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#3B82F6]" />
                  <span>Testing Connection...</span>
                </>
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span>Test Connection</span>
                </>
              )}
            </button>

            {testResult && (
              <div
                className={`text-xs font-mono flex items-center gap-1.5 ${
                  testResult.success ? 'text-white' : 'text-red-400'
                }`}
              >
                {testResult.success ? (
                  <Check className="w-4 h-4 text-[#3B82F6] shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                )}
                <span className="truncate max-w-[240px]">{testResult.message}</span>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-[#243144] flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] text-[#8C9CB2] hover:text-white rounded-xl text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow"
            >
              Save AI Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
