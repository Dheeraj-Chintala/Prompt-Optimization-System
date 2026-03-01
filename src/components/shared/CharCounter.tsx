interface CharCounterProps {
  count: number;
  max?: number;
}

export function CharCounter({ count, max }: CharCounterProps) {
  return (
    <div className="text-xs text-muted-foreground font-mono flex items-center justify-end px-1 mt-1">
      <span className={max && count > max ? 'text-red-500' : ''}>
        {count.toLocaleString()}
      </span>
      {max && <span> / {max.toLocaleString()}</span>}
      <span className="ml-1">chars</span>
    </div>
  );
}
