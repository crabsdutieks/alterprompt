import { useState } from 'react';
import { useMutation, useAction } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Skeleton } from '../ui/Skeleton';

interface CreatePromptsProps {
  onShowToast: (message: string, type: 'success' | 'error') => void;
}

export function CreatePrompts({ onShowToast }: CreatePromptsProps) {
  const [goal, setGoal] = useState('');
  const [context, setContext] = useState('');
  const [variants, setVariants] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateVariants = useAction(api.create.generateVariants);
  const savePrompt = useMutation(api.library.save);

  const handleGenerate = async () => {
    if (!goal.trim()) {
      onShowToast('Please enter a goal for your prompt', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateVariants({ goal: goal.trim(), context: context.trim() });
      if (result && result.length > 0) {
        setVariants(result);
        onShowToast('Prompts generated successfully!', 'success');
      } else {
        throw new Error('No variants generated');
      }
    } catch (error) {
      console.error('Generation error:', error);
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to generate prompts. Please try again.';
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

  const handleSave = async (variant: string, index: number) => {
    try {
      await savePrompt({
        mode: 'create',
        original: `${goal}${context ? ` | Context: ${context}` : ''}`,
        variants: [variant],
        final: null,
        tips: [],
      });
      onShowToast('Prompt saved to library!', 'success');
    } catch (error) {
      console.error('Save error:', error);
      onShowToast('Failed to save prompt', 'error');
    }
  };

  const strategies = [
    { name: 'Direct & Structured', description: 'Clear, step-by-step approach with specific instructions' },
    { name: 'Creative & Contextual', description: 'Rich context and creative framing for nuanced results' },
    { name: 'Role-based & Specific', description: 'Assigns expertise and persona for specialized output' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Create Optimized Prompts</h2>
        <p className="text-slate-300 text-lg">
          Describe your goal and context to generate three different prompt strategies tailored to your needs.
        </p>
      </div>

      <Card className="mb-8" gradient>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              What do you want to achieve? *
            </label>
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Example: Write a product description for a sustainable water bottle that appeals to environmentally conscious consumers..."
              className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none backdrop-blur-sm transition-all duration-300"
              aria-label="Describe your goal"
              rows={4}
            />
            <p className="text-xs text-slate-500 mt-2">
              Be specific about your desired outcome and target audience
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Additional Context (Optional)
            </label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Example: The bottle is made from recycled materials, costs $25, and our brand focuses on ocean conservation..."
              className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none backdrop-blur-sm transition-all duration-300"
              aria-label="Additional context (optional)"
              rows={3}
            />
            <p className="text-xs text-slate-500 mt-2">
              Include constraints, requirements, or background information
            </p>
          </div>

          <Button 
            onClick={handleGenerate} 
            loading={isLoading}
            disabled={!goal.trim()}
            className="w-full sm:w-auto"
          >
            {isLoading ? 'Generating Prompts...' : 'Generate 3 Prompt Strategies'}
          </Button>
        </div>
      </Card>

      {/* Loading Skeletons */}
      {isLoading && (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-300 mb-4">
              <div className="w-4 h-4 border-2 border-violet-400 border-t-transparent rounded-full animate-spin" />
              Generating optimized prompts...
            </div>
            <p className="text-slate-400 text-sm">This may take a few seconds</p>
          </div>
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-32 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-10 w-20" />
                  <Skeleton className="h-10 w-20" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Results */}
      {variants.length > 0 && !isLoading && (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-white mb-2">Your Optimized Prompts</h3>
            <p className="text-slate-400">Three different strategies, each optimized for different use cases</p>
          </div>
          
          {variants.map((variant, index) => (
            <Card key={index} hover gradient>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {strategies[index]?.name || `Strategy ${index + 1}`}
                      </h3>
                    </div>
                    <p className="text-slate-400 text-sm mb-4">
                      {strategies[index]?.description || 'Optimized prompt strategy'}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-violet-500/20 text-violet-400 rounded-full text-sm font-medium">
                    Strategy {index + 1}
                  </span>
                </div>
                
                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 backdrop-blur-sm">
                  <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {variant}
                  </p>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleCopy(variant)}
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSave(variant, index)}
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                    Save
                  </Button>
                </div>
              </div>
            </Card>
          ))}
          
          {/* Tips Section */}
          <Card className="mt-8 bg-gradient-to-r from-violet-500/10 to-purple-500/10 border-violet-500/20">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Pro Tips
              </h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                  <span>Test each strategy with your specific use case to see which works best</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                  <span>Combine elements from different strategies for even better results</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                  <span>Save your favorites to build a personal prompt library</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
