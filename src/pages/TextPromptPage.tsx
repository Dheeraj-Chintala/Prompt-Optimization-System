import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { PromptCategory } from '../types';
import { usePromptGeneration } from '../hooks/usePromptGeneration';
import { CategorySelector } from '../components/shared/CategorySelector';
import { CharCounter } from '../components/shared/CharCounter';
import { LoadingSpinner } from '../components/shared/LoadingSpinner';
import { PromptOutput } from '../components/prompt/PromptOutput';

export function TextPromptPage() {
  const [inputText, setInputText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | null>(null);

  const { isLoading, result, generateTextPrompt } = usePromptGeneration();

  const handleGenerate = () => {
    if (selectedCategory) {
      generateTextPrompt(inputText, selectedCategory);
    }
  };

  const isGenerateDisabled = !inputText.trim() || !selectedCategory || isLoading;

  return (
    <div className="space-y-12 animate-in fade-in duration-500">

      {/* HERO */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Supercharge your{' '}
          <span className="bg-gradient-to-r from-primary to-gray-500 bg-clip-text text-transparent">
            Prompts
          </span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Transform rough ideas into structured, high-performance AI prompts with intelligent optimization layers.
        </p>
      </div>

      {/* MAIN STUDIO LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

        {/* LEFT SIDE – CONTROLS */}
        <div className="lg:col-span-3 space-y-10">

          {/* MODE SELECTOR */}
          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
              Select Mode
            </h2>
            <CategorySelector
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>

          {/* DRAFT AREA */}
          <div className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
              Draft Your Idea
            </h2>

            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Describe your idea here... e.g., I need a blog post explaining why clean code matters for startups."
                className="
                  w-full min-h-[220px] p-6 rounded-2xl 
                  bg-card/50 backdrop-blur-lg
                  border border-border/60
                  focus:border-primary focus:ring-1 focus:ring-primary
                  shadow-lg shadow-black/5
                  text-foreground resize-y outline-none transition-all
                "
                disabled={isLoading}
              />
              <CharCounter count={inputText.length} />
            </div>
          </div>

          {/* GENERATE BUTTON */}
          <button
            onClick={handleGenerate}
            disabled={isGenerateDisabled}
            className={`
              w-full flex items-center justify-center gap-2 
              py-4 rounded-2xl font-semibold text-lg transition-all duration-300
              ${isGenerateDisabled
                ? 'bg-muted text-muted-foreground cursor-not-allowed border border-border'
                : 'bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 shadow-xl shadow-primary/20'}
            `}
          >
            {isLoading ? (
              <span className="animate-pulse">Optimizing...</span>
            ) : (
              <>
                <Sparkles size={18} />
                Generate Optimized Prompt
              </>
            )}
          </button>

        </div>

        {/* RIGHT SIDE – PROMPT STUDIO */}
        <div className="lg:col-span-2">
          <div className="sticky top-8 min-h-[500px] rounded-2xl border border-border/60 bg-card/40 backdrop-blur-lg shadow-xl p-6 flex flex-col">

            {/* HEADER */}
            <div className="mb-4">
              <h3 className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
                Prompt Studio
              </h3>
            </div>

            {/* CONTENT */}
            <div className="flex-1 overflow-auto custom-scrollbar">

              {isLoading && (
                <div className="flex items-center justify-center h-full">
                  <LoadingSpinner text="Crafting your optimized prompt..." />
                </div>
              )}

              {!isLoading && result && (
                <PromptOutput prompt={result} />
              )}

              {!isLoading && !result && (
                <div className="flex flex-col items-center justify-center text-center h-full text-muted-foreground space-y-4">
                  <Sparkles className="w-12 h-12 opacity-20" />
                  <p>
                    Your optimized prompt will appear here.
                    Start by selecting a mode and drafting your idea.
                  </p>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}