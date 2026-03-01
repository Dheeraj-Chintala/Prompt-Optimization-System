import { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { usePromptGeneration } from '../hooks/usePromptGeneration';
import { ImageUploader } from '../components/prompt/ImageUploader';
import { LoadingSpinner } from '../components/shared/LoadingSpinner';
import { PromptOutput } from '../components/prompt/PromptOutput';

export function ImagePromptPage() {
  const [base64Image, setBase64Image] = useState<string | null>(null);
  
  const { isLoading, result, imageAnalysis, generateImagePrompt } = usePromptGeneration();

  const handleAnalyze = () => {
    if (base64Image) {
      generateImagePrompt(base64Image);
    }
  };

  const isAnalyzeDisabled = !base64Image || isLoading;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Image to
          <span className="bg-gradient-to-r from-primary to-muted-foreground bg-clip-text text-transparent ml-3">
            Prompt
          </span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Upload any reference image and our Vision AI will extract a highly detailed, reusable prompt that you can use to recreate the same exact style, lighting, and composition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-primary/10 text-primary text-sm font-medium">1</span>
            Upload Reference Image
          </h2>
          <ImageUploader 
            onImageSelected={setBase64Image}
            disabled={isLoading}
          />

          <div className="pt-4 flex justify-end lg:justify-start">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzeDisabled}
              className={`
                flex items-center gap-2 px-8 py-3 w-full sm:w-auto justify-center rounded-xl font-semibold transition-all duration-300
                ${isAnalyzeDisabled 
                  ? 'bg-muted text-muted-foreground cursor-not-allowed' 
                  : 'bg-foreground text-background hover:bg-foreground/90 hover:-translate-y-0.5 shadow-lg shadow-black/10 dark:shadow-white/5'}
              `}
            >
              {isLoading ? (
                <span className="animate-pulse">Analyzing pixel by pixel...</span>
              ) : (
                <>
                  <Sparkles size={18} />
                  Analyze & Extract Prompt
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2 lg:opacity-0 hidden lg:flex">
            <span>2</span> Result
          </h2>

          <div className="h-full">
            {!isLoading && !result && (
              <div className="h-full min-h-[300px] border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-card/50">
                <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center mb-4">
                  <ArrowRight className="text-muted-foreground" size={24} />
                </div>
                <p className="text-muted-foreground">Upload an image and hit analyze to see the magic happen.</p>
              </div>
            )}

            {isLoading && (
              <div className="h-full min-h-[300px] flex items-center justify-center border border-border rounded-2xl bg-card">
                <LoadingSpinner text="Decoding visual elements..." />
              </div>
            )}

            {!isLoading && result && imageAnalysis && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500 space-y-6">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {Object.entries({
                    'Style': imageAnalysis.style,
                    'Lighting': imageAnalysis.lighting,
                    'Composition': imageAnalysis.composition,
                    'Mood': imageAnalysis.mood
                  }).map(([key, value]) => (
                    <div key={key} className="bg-muted/50 p-3 sm:p-4 rounded-xl border border-border/50 hover:border-border transition-colors">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{key}</h4>
                      <p className="text-sm font-medium text-foreground line-clamp-2" title={value}>{value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 sm:p-6 relative">
                  <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-background border border-border px-3 py-1 rounded-xl text-xs font-medium text-primary shadow-sm flex items-center gap-1">
                    <Sparkles size={12} /> Pro Tip
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We've replaced the main subject with <strong className="text-foreground bg-primary/10 px-1 py-0.5 rounded">[SUBJECT]</strong>. Try replacing it with anything you want (e.g., "A golden retriever wearing sunglasses")!
                  </p>
                </div>

                <PromptOutput prompt={result} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
