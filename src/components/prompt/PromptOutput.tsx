import { CopyButton } from '../shared/CopyButton';
import { CharCounter } from '../shared/CharCounter';
import { CheckCircle2 } from 'lucide-react';

interface PromptOutputProps {
  prompt: string;
}

export function PromptOutput({ prompt }: PromptOutputProps) {
  if (!prompt) return null;

  return (
    <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center justify-center p-1.5 bg-foreground text-background rounded-full shadow-sm">
          <CheckCircle2 size={16} strokeWidth={3} />
        </div>
        <h3 className="font-semibold text-lg text-foreground">Generated Prompt</h3>
      </div>
      
      <div className="relative group">
        <div className="absolute -inset-px bg-gradient-to-b from-foreground/5 to-transparent rounded-[2rem] blur-md opacity-50 group-hover:opacity-100 transition duration-500"></div>
        <div className="relative bg-background border border-border/80 rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_30px_-4px_rgba(255,255,255,0.02)]">
          <div className="absolute top-6 right-6">
            <CopyButton text={prompt} />
          </div>
          
          <pre className="font-mono text-[15px] leading-relaxed whitespace-pre-wrap word-break-words text-foreground mt-1 mb-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-12">
            {prompt}
          </pre>
          
          <div className="mt-8 pt-5 border-t border-border/50 flex justify-between items-center">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Ready to use</span>
            <CharCounter count={prompt.length} />
          </div>
        </div>
      </div>
    </div>
  );
}
