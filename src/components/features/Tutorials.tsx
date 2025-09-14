import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface TutorialsProps {
  onShowToast: (message: string, type: 'success' | 'error') => void;
}

interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: 'basics' | 'advanced' | 'examples';
  content: {
    sections: {
      title: string;
      content: string;
      example?: string;
    }[];
  };
}

const tutorials: Tutorial[] = [
  {
    id: 'prompt-basics',
    title: 'Prompt Engineering Basics',
    description: 'Learn the fundamentals of writing effective AI prompts',
    category: 'basics',
    content: {
      sections: [
        {
          title: 'What Makes a Good Prompt?',
          content: 'A good prompt is clear, specific, and provides enough context for the AI to understand exactly what you want. It should include the task, context, and desired output format.',
          example: 'Bad: "Write about dogs"\nGood: "Write a 200-word informative paragraph about Golden Retrievers, focusing on their temperament and suitability as family pets."'
        },
        {
          title: 'Be Specific and Clear',
          content: 'Vague prompts lead to vague results. Always specify what you want, how you want it, and any constraints or requirements.',
          example: 'Instead of: "Help me with marketing"\nTry: "Create 5 social media post ideas for a sustainable fashion brand targeting millennials, focusing on eco-friendly materials and ethical production."'
        },
        {
          title: 'Provide Context',
          content: 'Give the AI background information it needs to provide relevant and accurate responses. Context helps the AI understand your perspective and requirements.',
          example: 'Context example: "I\'m a small business owner with a local bakery. I need help creating a weekly email newsletter for my customers that highlights new products and baking tips."'
        }
      ]
    }
  },
  {
    id: 'advanced-techniques',
    title: 'Advanced Prompt Techniques',
    description: 'Master advanced strategies for complex tasks',
    category: 'advanced',
    content: {
      sections: [
        {
          title: 'Chain of Thought Prompting',
          content: 'Ask the AI to show its reasoning step-by-step. This improves accuracy for complex problems and helps you understand the logic.',
          example: 'Add phrases like:\n- "Let\'s think step by step"\n- "Show your reasoning"\n- "Break this down into steps"'
        },
        {
          title: 'Role-Based Prompting',
          content: 'Assign the AI a specific role or persona to get more targeted responses. This helps the AI understand the perspective and expertise level needed.',
          example: 'Examples:\n- "Act as a senior marketing manager..."\n- "You are an expert chef with 20 years of experience..."\n- "As a financial advisor, explain..."'
        },
        {
          title: 'Few-Shot Learning',
          content: 'Provide examples of the desired input-output format. This teaches the AI the pattern you want it to follow.',
          example: 'Format:\nExample 1: [input] → [desired output]\nExample 2: [input] → [desired output]\nNow do: [your actual input]'
        }
      ]
    }
  },
  {
    id: 'common-mistakes',
    title: 'Common Mistakes to Avoid',
    description: 'Learn what not to do when crafting prompts',
    category: 'basics',
    content: {
      sections: [
        {
          title: 'Being Too Vague',
          content: 'Avoid prompts that are too general or open-ended. The AI needs specific direction to provide useful results.',
          example: 'Avoid: "Make it better"\nInstead: "Improve the clarity and persuasiveness of this sales email by adding specific benefits and a stronger call-to-action."'
        },
        {
          title: 'Overcomplicating',
          content: 'Don\'t try to do too many things in one prompt. Break complex tasks into smaller, focused prompts.',
          example: 'Instead of asking for a complete marketing strategy, ask for:\n1. Target audience analysis\n2. Key messaging\n3. Channel recommendations\n4. Content calendar'
        },
        {
          title: 'Ignoring Output Format',
          content: 'Always specify how you want the response formatted. This saves time and ensures usability.',
          example: 'Specify format:\n- "Provide as a bulleted list"\n- "Format as a table with columns for..."\n- "Write in paragraph form, 150 words max"'
        }
      ]
    }
  },
  {
    id: 'content-creation',
    title: 'Content Creation Prompts',
    description: 'Ready-to-use prompts for various content types',
    category: 'examples',
    content: {
      sections: [
        {
          title: 'Blog Post Writing',
          content: 'Structure your blog post prompts with clear objectives and target audience.',
          example: 'Template:\n"Write a [word count] blog post about [topic] for [target audience]. Include:\n- An engaging introduction with a hook\n- 3-5 main points with examples\n- A conclusion with actionable takeaways\n- SEO-friendly subheadings\nTone: [professional/casual/friendly]"'
        },
        {
          title: 'Social Media Content',
          content: 'Create engaging social media posts with platform-specific considerations.',
          example: 'Template:\n"Create [number] social media posts for [platform] about [topic]. Each post should:\n- Be [character limit] characters or less\n- Include relevant hashtags\n- Have a clear call-to-action\n- Match [brand voice/tone]\nTarget audience: [description]"'
        },
        {
          title: 'Email Marketing',
          content: 'Craft compelling email campaigns with clear objectives.',
          example: 'Template:\n"Write a marketing email for [product/service] with the subject line and body. Goals:\n- [specific objective]\n- Target audience: [description]\n- Key benefits to highlight: [list]\n- Desired action: [specific CTA]\nTone: [description]"'
        }
      ]
    }
  },
  {
    id: 'business-prompts',
    title: 'Business & Professional Prompts',
    description: 'Prompts for business analysis, planning, and communication',
    category: 'examples',
    content: {
      sections: [
        {
          title: 'Business Analysis',
          content: 'Use structured prompts for business insights and analysis.',
          example: 'Template:\n"Analyze [business situation/data] and provide:\n1. Key findings and trends\n2. Potential opportunities\n3. Risks and challenges\n4. Recommended actions\nContext: [relevant background]\nFocus on: [specific areas of interest]"'
        },
        {
          title: 'Meeting Summaries',
          content: 'Create comprehensive meeting summaries and action items.',
          example: 'Template:\n"Summarize this meeting transcript into:\n1. Key decisions made\n2. Action items with owners and deadlines\n3. Important discussion points\n4. Next steps\nFormat as a professional meeting summary for distribution to stakeholders."'
        },
        {
          title: 'Proposal Writing',
          content: 'Structure business proposals with clear value propositions.',
          example: 'Template:\n"Create a business proposal for [project/service] including:\n- Executive summary\n- Problem statement\n- Proposed solution with benefits\n- Timeline and deliverables\n- Investment required\nClient: [description]\nProject scope: [details]"'
        }
      ]
    }
  }
];

export function Tutorials({ onShowToast }: TutorialsProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'basics' | 'advanced' | 'examples'>('all');
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);

  const filteredTutorials = selectedCategory === 'all' 
    ? tutorials 
    : tutorials.filter(t => t.category === selectedCategory);

  const handleCopyExample = async (example: string) => {
    try {
      await navigator.clipboard.writeText(example);
      onShowToast('Example copied to clipboard!', 'success');
    } catch (error) {
      onShowToast('Failed to copy example', 'error');
    }
  };

  if (selectedTutorial) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedTutorial(null)}
            className="mb-4"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Tutorials
          </Button>
          
          <h2 className="text-3xl font-bold text-white mb-4">{selectedTutorial.title}</h2>
          <p className="text-slate-300 text-lg">{selectedTutorial.description}</p>
        </div>

        <div className="space-y-8">
          {selectedTutorial.content.sections.map((section, index) => (
            <Card key={index} gradient>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  {section.title}
                </h3>
                
                <p className="text-slate-300 leading-relaxed">{section.content}</p>
                
                {section.example && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-violet-300">Example:</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopyExample(section.example!)}
                      >
                        Copy
                      </Button>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4">
                      <pre className="text-slate-200 text-sm whitespace-pre-wrap font-mono leading-relaxed">
                        {section.example}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Learn Prompt Engineering</h2>
        <p className="text-slate-300 text-lg">
          Master the art of crafting effective AI prompts with our comprehensive tutorials and examples.
        </p>
      </div>

      {/* Category Filter */}
      <Card className="mb-8">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Tutorials', count: tutorials.length },
            { id: 'basics', label: 'Basics', count: tutorials.filter(t => t.category === 'basics').length },
            { id: 'advanced', label: 'Advanced', count: tutorials.filter(t => t.category === 'advanced').length },
            { id: 'examples', label: 'Examples', count: tutorials.filter(t => t.category === 'examples').length },
          ].map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id as any)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ease-out min-h-[44px] flex items-center gap-2 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-violet-500/20 to-purple-500/20 text-white border border-violet-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {category.label}
              <span className="px-2 py-1 bg-slate-700/50 rounded-full text-xs">
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </Card>

      {/* Tutorial Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTutorials.map((tutorial) => (
          <Card 
            key={tutorial.id} 
            hover 
            className="cursor-pointer group"
            onClick={() => setSelectedTutorial(tutorial)}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  tutorial.category === 'basics' 
                    ? 'bg-emerald-500/20 text-emerald-400' 
                    : tutorial.category === 'advanced'
                    ? 'bg-orange-500/20 text-orange-400'
                    : 'bg-violet-500/20 text-violet-400'
                }`}>
                  {tutorial.category === 'basics' ? 'Beginner' : 
                   tutorial.category === 'advanced' ? 'Advanced' : 'Examples'}
                </div>
                <svg className="w-5 h-5 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors duration-300">
                  {tutorial.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {tutorial.description}
                </p>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                {tutorial.content.sections.length} sections
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Tips Section */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-white mb-6">Quick Tips</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              ),
              title: 'Start with the end in mind',
              tip: 'Always specify what format you want the output in before describing the task.'
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'Context is king',
              tip: 'Provide relevant background information to help the AI understand your specific situation.'
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              ),
              title: 'Iterate and refine',
              tip: 'Don\'t expect perfect results on the first try. Refine your prompts based on the outputs you get.'
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'Test with examples',
              tip: 'Include examples in your prompts to show the AI exactly what kind of response you\'re looking for.'
            }
          ].map((tip, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-violet-500/20 to-purple-500/20 rounded-lg flex items-center justify-center text-violet-400 flex-shrink-0">
                  {tip.icon}
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">{tip.title}</h4>
                  <p className="text-slate-400 text-sm">{tip.tip}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
