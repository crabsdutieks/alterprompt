import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Skeleton } from '../ui/Skeleton';
import type { Id } from '../../../convex/_generated/dataModel';

interface LibraryProps {
  onShowToast: (message: string, type: 'success' | 'error') => void;
}

export function Library({ onShowToast }: LibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'create' | 'improve'>('all');
  const [selectedPrompt, setSelectedPrompt] = useState<Id<'prompts'> | null>(null);

  const prompts = useQuery(api.library.list, {
    search: searchTerm || undefined,
    mode: filterMode === 'all' ? undefined : filterMode,
  });
  
  const selectedPromptData = useQuery(api.library.get, 
    selectedPrompt ? { id: selectedPrompt } : 'skip'
  );
  
  const removePrompt = useMutation(api.library.remove);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast('Copied to clipboard!', 'success');
    } catch (error) {
      onShowToast('Failed to copy to clipboard', 'error');
    }
  };

  const handleDelete = async (id: Id<'prompts'>) => {
    if (!confirm('Are you sure you want to delete this prompt?')) return;
    
    try {
      await removePrompt({ id });
      onShowToast('Prompt deleted successfully!', 'success');
      if (selectedPrompt === id) {
        setSelectedPrompt(null);
      }
    } catch (error) {
      onShowToast('Failed to delete prompt', 'error');
    }
  };

  const formatDate = (timestamp: number) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(timestamp));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Prompt Library</h2>
        <p className="text-slate-300">
          Manage and search through your saved prompts and improvements.
        </p>
      </div>

      {/* Filters and Search */}
      <Card className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search prompts..."
              className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent backdrop-blur-sm transition-all duration-300"
              aria-label="Search through your saved prompts"
            />
          </div>
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'create', label: 'Created' },
              { id: 'improve', label: 'Improved' },
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setFilterMode(filter.id as any)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ease-out min-h-[44px] ${
                  filterMode === filter.id
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Prompt List */}
        <div className="lg:col-span-2 space-y-4">
          {prompts === undefined ? (
            // Loading skeletons
            Array.from({ length: 5 }).map((_, i) => (
              <Card key={i}>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-5 w-16" />
                  </div>
                  <Skeleton className="h-4 w-32" />
                  <div className="flex gap-2">
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-8 w-16" />
                    <Skeleton className="h-8 w-16" />
                  </div>
                </div>
              </Card>
            ))
          ) : prompts.length === 0 ? (
            // Empty state
            <Card>
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {searchTerm ? 'No matching prompts' : 'Your library is empty'}
                </h3>
                <p className="text-slate-400 mb-6 max-w-md mx-auto">
                  {searchTerm 
                    ? 'Try adjusting your search terms or filters to find what you\'re looking for.' 
                    : 'Start creating or improving prompts to build your personal library.'
                  }
                </p>
              </div>
            </Card>
          ) : (
            // Prompt list
            prompts.map((prompt) => (
              <Card 
                key={prompt._id} 
                hover
                className={`cursor-pointer transition-all duration-200 ${
                  selectedPrompt === prompt._id ? 'ring-2 ring-violet-500 bg-violet-500/5' : ''
                }`}
                onClick={() => setSelectedPrompt(prompt._id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPrompt(prompt._id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${prompt.mode === 'create' ? 'created' : 'improved'} prompt`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className="text-white font-medium line-clamp-2">
                      {prompt.mode === 'create' 
                        ? prompt.original.split('|')[0].trim()
                        : `Improved: ${prompt.original.substring(0, 60)}...`
                      }
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      prompt.mode === 'create' 
                        ? 'bg-violet-500/20 text-violet-400' 
                        : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {prompt.mode === 'create' ? 'Created' : 'Improved'}
                    </span>
                  </div>
                  
                  <p className="text-slate-400 text-sm">
                    {formatDate(prompt.createdAt)}
                  </p>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPrompt(prompt._id);
                      }}
                    >
                      View
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        const textToCopy = prompt.mode === 'create' 
                          ? prompt.variants[0] || prompt.original
                          : prompt.final || prompt.original;
                        handleCopy(textToCopy);
                      }}
                    >
                      Copy
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(prompt._id);
                      }}
                      className="text-rose-400 hover:text-rose-300"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1 order-first lg:order-last">
          {selectedPromptData ? (
            <Card className="sticky top-24">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-white">
                    {selectedPromptData.mode === 'create' ? 'Created Prompt' : 'Improved Prompt'}
                  </h3>
                  <button
                    onClick={() => setSelectedPrompt(null)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {selectedPromptData.mode === 'create' ? (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-slate-300 mb-2">Original Goal</h4>
                      <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-600">
                        <p className="text-slate-200 text-sm">{selectedPromptData.original}</p>
                      </div>
                    </div>
                    
                    {selectedPromptData.variants.map((variant, index) => (
                      <div key={index}>
                        <h4 className="text-sm font-medium text-slate-300 mb-2">
                          Variant {index + 1}
                        </h4>
                        <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-600">
                          <p className="text-slate-200 text-sm whitespace-pre-wrap">{variant}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-slate-300 mb-2">Original</h4>
                      <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-600">
                        <p className="text-slate-200 text-sm whitespace-pre-wrap">{selectedPromptData.original}</p>
                      </div>
                    </div>
                    
                    {selectedPromptData.final && (
                      <div>
                        <h4 className="text-sm font-medium text-slate-300 mb-2">Improved</h4>
                        <div className="bg-emerald-500/10 rounded-xl p-3 border border-emerald-500/30">
                          <p className="text-slate-200 text-sm whitespace-pre-wrap">{selectedPromptData.final}</p>
                        </div>
                      </div>
                    )}
                    
                    {selectedPromptData.tips.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-slate-300 mb-2">Tips</h4>
                        <ul className="space-y-2">
                          {selectedPromptData.tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                              <p className="text-slate-300 text-sm">{tip}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-4 border-t border-slate-700">
                  <p className="text-slate-400 text-xs">
                    Created {formatDate(selectedPromptData.createdAt)}
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            <Card>
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <p className="text-slate-400 text-sm">
                  Select a prompt to view details
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
