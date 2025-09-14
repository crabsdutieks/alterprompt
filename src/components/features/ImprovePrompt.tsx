import { useState } from 'react';
import { useMutation, useAction } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Skeleton } from '../ui/Skeleton';

interface ImprovePromptProps {
  onShowToast: (message: string, type: 'success' | 'error') => void;
}

interface ImprovementResult {
  final: string;
  rationale: string[];
  tips: string[];
}

export function ImprovePrompt({ onShowToast }: ImprovePromptProps) {
  const [originalPrompt, setOriginalPrompt] = useState('');
  const [result, setResult] = useState<ImprovementResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'final' | 'changes' | 'tips'>('final');

  const enhancePrompt = useAction(api.improve.enhance);
  const savePrompt = useMutation(api.library.save);

  const handleImprove = async () => {
    if (!originalPrompt.trim()) {
      onShowToast('Please enter a prompt to improve', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const improvement = await enhancePrompt({ prompt: originalPrompt.trim() });
      if (improvement && improvement.final) {
        setResult(improvement);
        setActiveTab('final');
        onShowToast('Prompt improved successfully!', 'success');
      } else {
        throw new Error('Invalid improvement result');
      }
    } catch (error) {
      console.error('Improvement error:', error);
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to improve prompt. Please try again.';
      onShowToast(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast('Copied to clipboard!', 'success');
    } catch (error) {
      onShowToast('Failed to copy to clipboard', 'error');
    }
  };

  const handleSave = async () => {
    if (!result) return;
    
    try {
      await savePrompt({
        mode: 'improve',
        original: originalPrompt,
        variants: [],
        final: result.final,
        tips: result.tips,
      });
      onShowToast('Prompt pair saved to library!', 'success');
    } catch (error) {
      console.error('Save error:', error);
      onShowToast('Failed to save prompt pair', 'error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Improve Your Prompt</h2>
        <p className="text-slate-300 text-lg">
          Paste your existing prompt to get an enhanced version with detailed improvements and expert analysis.
        </p>
      </div>

      <Card className="mb-8" gradient>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Your Current Prompt *
            </label>
            <textarea
              value={originalPrompt}
              onChange={(e) => setOriginalPrompt(e.target.value)}
              placeholder="Paste your prompt here to get an improved version with detailed analysis...

Example: 'Write a blog post about AI'"
              className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none backdrop-blur-sm transition-all duration-300"
              aria-label="Your current prompt to improve"
              rows={6}
            />
            <p className="text-xs text-slate-500 mt-2">
              The more specific your original prompt, the better the improvements will be
            </p>
          </div>

          <Button 
            onClick={handleImprove} 
            loading={isLoading}
            disabled={!originalPrompt.trim()}
            className="w-full sm:w-auto"
          >
            {isLoading ? 'Analyzing & Improving...' : 'Improve My Prompt'}
          </Button>
        </div>
      </Card>

      {/* Loading Skeleton */}
      {isLoading && (
        <Card>
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-300 mb-4">
                <div className="w-4 h-4 border-2 border-violet-400 border-t-transparent rounded-full animate-spin" />
                Analyzing and improving your prompt...
              </div>
              <p className="text-slate-400 text-sm">AI is reviewing your prompt for optimization opportunities</p>
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-10 w-20" />
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-16" />
            </div>
            <Skeleton className="h-48 w-full" />
            <div className="flex gap-2">
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-20" />
            </div>
          </div>
        </Card>
      )}

      {/* Results */}
      {result && !isLoading && (
        <Card gradient>
          <div className="space-y-6">
            {/* Tabs */}
            <div className="flex gap-1 bg-slate-900/50 p-1 rounded-xl backdrop-blur-sm">
              {[
                { id: 'final', label: 'Improved Prompt', icon: '✨' },
                { id: 'changes', label: 'What Changed', icon: '🔍' },
                { id: 'tips', label: 'Expert Tips', icon: '💡' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ease-out min-h-[44px] flex items-center justify-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-white border border-violet-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[200px]">
              {activeTab === 'final' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">Your Improved Prompt</h3>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleCopy(result.final)}
                        variant="secondary"
                        size="sm"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                      </Button>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-xl p-6 border border-emerald-500/20 backdrop-blur-sm">
                    <p className="text-slate-200 leading-relaxed whitespace-pre-wrap text-base">
                      {result.final}
                    </p>
                  </div>
                  
                  <div className="bg-slate-900/30 rounded-xl p-4 border border-slate-700/30">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">Original for comparison:</h4>
                    <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
                      {originalPrompt}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'changes' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-white">What We Improved & Why</h3>
                  <div className="space-y-4">
                    {result.rationale.map((item, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-slate-900/30 rounded-xl border border-slate-700/30">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center text-blue-400 flex-shrink-0">
                          {index + 1}
                        </div>
                        <p className="text-slate-300 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'tips' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-white">Expert Tips for Better Prompts</h3>
                  <div className="space-y-4">
                    {result.tips.map((tip, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-r from-violet-500/5 to-purple-500/5 rounded-xl border border-violet-500/20">
                        <div className="w-8 h-8 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <p className="text-slate-300 leading-relaxed">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-6 border-t border-slate-700/50">
              <Button
                onClick={() => handleCopy(result.final)}
                variant="secondary"
                size="sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Improved
              </Button>
              <Button
                onClick={handleSave}
                variant="ghost"
                size="sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                Save to Library
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
