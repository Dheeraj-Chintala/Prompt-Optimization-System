import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Terminal, Image as ImageIcon } from 'lucide-react';
import { ThemeToggle } from '../shared/ThemeToggle';

export function Header() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 max-w-5xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <Sparkles size={24} className="animate-pulse" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:inline-block bg-gradient-to-r from-primary to-muted-foreground bg-clip-text text-transparent">
            PromptMaster
          </span>
        </div>

        <nav className="flex items-center gap-1 sm:gap-4 flex-1 justify-center sm:justify-end mr-2 sm:mr-8">
          <Link
            to="/"
            className={`
              flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
              ${location.pathname === '/' 
                ? 'bg-secondary text-foreground shadow-sm bg-muted' 
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'}
            `}
          >
            <Terminal size={18} />
            <span className="hidden sm:inline-block">Text to Prompt</span>
          </Link>
          
          <Link
            to="/image"
            className={`
              flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
              ${location.pathname === '/image' 
                ? 'bg-secondary text-foreground shadow-sm bg-muted' 
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'}
            `}
          >
            <ImageIcon size={18} />
            <span className="hidden sm:inline-block">Image to Prompt</span>
          </Link>
        </nav>

        <div className="flex items-center">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
