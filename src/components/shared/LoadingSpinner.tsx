export function LoadingSpinner({ text = 'Processing...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-r-2 border-indigo-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
        <div className="absolute inset-4 rounded-full border-b-2 border-pink-400 animate-spin" style={{ animationDuration: '1.2s' }}></div>
      </div>
      <p className="text-sm font-medium text-muted-foreground animate-pulse">
        {text}
      </p>
    </div>
  );
}
