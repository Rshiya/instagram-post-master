import React, { useState } from 'react';
import { Terminal, Copy, Check, X, ExternalLink, Cpu, Cloud, Laptop, AlertCircle } from 'lucide-react';

interface ApiTestingGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBrainSettings?: () => void;
}

export const ApiTestingGuideModal: React.FC<ApiTestingGuideModalProps> = ({
  isOpen,
  onClose,
  onOpenBrainSettings,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'local' | 'cloudflare'>('local');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#151D2A] border border-[#243144] rounded-2xl p-6 sm:p-7 max-w-2xl w-full shadow-2xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#243144] pb-3">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#3B82F6]" />
              <span>API & Local / Cloudflare Testing Guide</span>
            </h3>
            <p className="text-xs text-[#8C9CB2]">
              How the API works in preview, how to run it locally, and how to deploy to Cloudflare.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8C9CB2] hover:text-white p-1 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 p-1 bg-[#0B0F17] rounded-xl border border-[#243144] text-xs font-mono">
          <button
            type="button"
            onClick={() => setActiveTab('local')}
            className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'local'
                ? 'bg-[#3B82F6] text-white font-bold'
                : 'text-[#8C9CB2] hover:text-white'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>1. Test Locally (PC / Mac)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cloudflare')}
            className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'cloudflare'
                ? 'bg-[#3B82F6] text-white font-bold'
                : 'text-[#8C9CB2] hover:text-white'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>2. Cloudflare & Hosting</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-[#3B82F6] text-white font-bold'
                : 'text-[#8C9CB2] hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>3. AI Studio Preview Note</span>
          </button>
        </div>

        {/* TAB 1: LOCAL TESTING */}
        {activeTab === 'local' && (
          <div className="space-y-4 text-xs">
            <div className="bg-[#0B0F17] p-3.5 rounded-xl border border-[#243144] space-y-2">
              <span className="text-[11px] font-mono text-[#3B82F6] uppercase font-bold block">
                Quick Start: Run AlgoGhost Locally in 4 Steps
              </span>
              <p className="text-[#8C9CB2] leading-relaxed">
                AlgoGhost uses an Express full-stack backend (<code className="text-white">server.ts</code>) paired with Vite. Here is how to test all API routes on your own machine with your own API key:
              </p>
            </div>

            {/* Step 1 & 2 */}
            <div className="space-y-1.5">
              <span className="font-bold text-white font-mono">
                Step 1: Install Dependencies
              </span>
              <div className="relative">
                <pre className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] font-mono text-[11px] text-white overflow-x-auto">
                  npm install
                </pre>
                <button
                  type="button"
                  onClick={() => handleCopy('npm install', 'npm_install')}
                  className="absolute right-2.5 top-2.5 px-2 py-1 bg-[#151D2A] hover:bg-[#243144] border border-[#243144] rounded text-[10px] text-white font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'npm_install' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                  <span>{copiedKey === 'npm_install' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Step 3: .env */}
            <div className="space-y-1.5">
              <span className="font-bold text-white font-mono">
                Step 2: Create a .env file with your API key
              </span>
              <p className="text-[#8C9CB2] text-[11px]">
                Create a file named <code className="text-white">.env</code> in the project root:
              </p>
              <div className="relative">
                <pre className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] font-mono text-[11px] text-white overflow-x-auto">
{`GEMINI_API_KEY="your-gemini-api-key-here"
PORT=3000`}
                </pre>
                <button
                  type="button"
                  onClick={() => handleCopy(`GEMINI_API_KEY="your-gemini-api-key-here"\nPORT=3000`, 'env_file')}
                  className="absolute right-2.5 top-2.5 px-2 py-1 bg-[#151D2A] hover:bg-[#243144] border border-[#243144] rounded text-[10px] text-white font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'env_file' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                  <span>{copiedKey === 'env_file' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Step 4: Run dev */}
            <div className="space-y-1.5">
              <span className="font-bold text-white font-mono">
                Step 3: Start the Full-Stack Dev Server
              </span>
              <div className="relative">
                <pre className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] font-mono text-[11px] text-white overflow-x-auto">
                  npm run dev
                </pre>
                <button
                  type="button"
                  onClick={() => handleCopy('npm run dev', 'npm_dev')}
                  className="absolute right-2.5 top-2.5 px-2 py-1 bg-[#151D2A] hover:bg-[#243144] border border-[#243144] rounded text-[10px] text-white font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'npm_dev' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                  <span>{copiedKey === 'npm_dev' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-[#8C9CB2] text-[11px]">
                Your server starts on <code className="text-[#3B82F6]">http://localhost:3000</code>.
              </p>
            </div>

            {/* Step 5: Test curl */}
            <div className="space-y-1.5">
              <span className="font-bold text-white font-mono">
                Step 4: Test the Brainstorm API with curl
              </span>
              <div className="relative">
                <pre className="bg-[#0B0F17] p-3 rounded-xl border border-[#243144] font-mono text-[10px] text-white overflow-x-auto whitespace-pre-wrap">
{`curl -X POST http://localhost:3000/api/brainstorm-ideas \\
  -H "Content-Type: application/json" \\
  -d '{"account":{"id":"acc_1","handle":"@myhandle","name":"Tech Page","mode":"Tech & AI / AEO Leverage","signatureVoice":"Craftsman engineer","signatureSignoff":"Building the future","followers":5000}}'`}
                </pre>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `curl -X POST http://localhost:3000/api/brainstorm-ideas -H "Content-Type: application/json" -d '{"account":{"id":"acc_1","handle":"@myhandle","name":"Tech Page","mode":"Tech & AI / AEO Leverage","signatureVoice":"Craftsman engineer","signatureSignoff":"Building the future","followers":5000}}'`,
                      'curl_brain'
                    )
                  }
                  className="absolute right-2.5 top-2.5 px-2 py-1 bg-[#151D2A] hover:bg-[#243144] border border-[#243144] rounded text-[10px] text-white font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'curl_brain' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#3B82F6]" />}
                  <span>{copiedKey === 'curl_brain' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CLOUDFLARE & HOSTING */}
        {activeTab === 'cloudflare' && (
          <div className="space-y-4 text-xs">
            <div className="bg-[#0B0F17] p-3.5 rounded-xl border border-[#243144] space-y-1.5">
              <span className="text-[11px] font-mono text-[#3B82F6] uppercase font-bold block">
                Deploying to Cloudflare Pages & Workers
              </span>
              <p className="text-[#8C9CB2] leading-relaxed">
                Cloudflare offers two ways to host this applet:
              </p>
            </div>

            <div className="space-y-3">
              {/* Option A: Cloudflare Pages */}
              <div className="bg-[#0B0F17] p-4 rounded-xl border border-[#243144] space-y-2">
                <span className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-[10px]">A</span>
                  <span>Cloudflare Pages (Client SPA + AI Key in UI)</span>
                </span>
                <p className="text-[#8C9CB2] text-[11px] leading-relaxed">
                  The client SPA builds with standard Vite. If you host it on Cloudflare Pages as a static SPA:
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                  <div className="bg-[#151D2A] p-2 rounded border border-[#243144]">
                    <span className="text-[#8C9CB2] block">BUILD COMMAND:</span>
                    <span className="text-white font-bold">npm run build</span>
                  </div>
                  <div className="bg-[#151D2A] p-2 rounded border border-[#243144]">
                    <span className="text-[#8C9CB2] block">OUTPUT DIRECTORY:</span>
                    <span className="text-white font-bold">dist</span>
                  </div>
                </div>
                <p className="text-[#8C9CB2] text-[11px]">
                  Users can enter their Gemini or OpenAI key directly in the <strong>Brain Settings</strong> button in the UI, and the procedural generator ensures 100% functionality even with zero backend.
                </p>
              </div>

              {/* Option B: Cloudflare Workers / Node Backend */}
              <div className="bg-[#0B0F17] p-4 rounded-xl border border-[#243144] space-y-2">
                <span className="font-bold text-white font-mono text-xs flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#3B82F6] text-white flex items-center justify-center text-[10px]">B</span>
                  <span>Full-Stack Cloudflare / Node Container (Server Proxy)</span>
                </span>
                <p className="text-[#8C9CB2] text-[11px] leading-relaxed">
                  To run the Express proxy (<code className="text-white">server.ts</code>) that holds your secret <code className="text-white">GEMINI_API_KEY</code> server-side, deploy with Node.js runtime:
                </p>
                <div className="relative">
                  <pre className="bg-[#151D2A] p-3 rounded-lg border border-[#243144] font-mono text-[10px] text-white overflow-x-auto">
{`# 1. Build client bundle
npm run build

# 2. Run production server
NODE_ENV=production node server.ts`}
                  </pre>
                </div>
                <p className="text-[#8C9CB2] text-[11px]">
                  Add <code className="text-white">GEMINI_API_KEY</code> in the Cloudflare Dashboard under <em>Settings &gt; Environment Variables</em>. Also works seamlessly on Docker, Google Cloud Run, Railway, or Render.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: AI STUDIO PREVIEW NOTE */}
        {activeTab === 'preview' && (
          <div className="space-y-4 text-xs">
            <div className="bg-[#0B0F17] p-4 rounded-xl border border-[#243144] space-y-2.5">
              <div className="flex items-center gap-2 text-amber-400 font-bold font-mono">
                <AlertCircle className="w-4 h-4" />
                <span>Why You Might See "Quota Reached" in Preview:</span>
              </div>
              <p className="text-[#8C9CB2] leading-relaxed">
                In Google AI Studio Build previews, all public users share default development quotas. When the default quota is exhausted or rate-limited by Google, direct model calls return HTTP 429.
              </p>
              <div className="p-3 bg-[#151D2A] rounded-lg border border-[#243144] space-y-2">
                <strong className="text-white block font-mono">
                  Why AlgoGhost Still Works Flawlessly:
                </strong>
                <p className="text-[#8C9CB2] leading-relaxed">
                  We built an <strong>Algorithmic Procedural Engine</strong> directly into AlgoGhost. If an API call fails or quota is exhausted, the app instantly and transparently synthesizes high-fidelity, persona-calibrated prompt packages tailored to your account's exact signature, niche, and followers count!
                </p>
              </div>
            </div>

            {/* Test Connection Button */}
            <div className="flex items-center justify-between p-3.5 bg-[#0B0F17] rounded-xl border border-[#243144]">
              <div>
                <span className="text-white font-bold block">
                  Add Your Own Private API Key:
                </span>
                <span className="text-[#8C9CB2] text-[11px]">
                  Plug in your own Gemini Pro, OpenAI, or Claude key in Brain Settings for unlimited live AI calls.
                </span>
              </div>

              {onOpenBrainSettings && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBrainSettings();
                  }}
                  className="px-3.5 py-2 bg-[#3B82F6] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Open Brain Settings</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#243144] text-xs">
          <span className="text-[#8C9CB2] font-mono text-[11px]">
            Dev server running on port 3000
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#0B0F17] hover:bg-[#1a2333] border border-[#243144] text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
