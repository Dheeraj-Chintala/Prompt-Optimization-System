import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import toast from 'react-hot-toast';

interface CopyButtonProps {
  text: string;
  className?: string;
}

export function CopyButton({ text, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied to clipboard!');
      
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      toast.error('Failed to copy text.');
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`absolute top-4 right-4 p-2 bg-background/80 backdrop-blur border border-border rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-all duration-200 ${copied ? 'text-green-500 hover:text-green-500' : ''} ${className}`}
      aria-label="Copy to clipboard"
      title="Copy to clipboard"
    >
      {copied ? <Check size={18} /> : <Copy size={18} />}
    </button>
  );
}
