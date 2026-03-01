import type { ReactNode } from 'react';
import { Header } from './Header';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-background text-foreground transition-colors duration-300">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/5 via-muted/20 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-muted/50 blur-[120px] pointer-events-none -z-10" />

      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl w-full">
        {children}
      </main>

      <footer className="py-6 text-center text-sm text-muted-foreground border-t border-border/40 w-full mt-auto">
        <p>Built with React, tailwindcss v4, and OpenRouter APIs.</p>
      </footer>
    </div>
  );
}
