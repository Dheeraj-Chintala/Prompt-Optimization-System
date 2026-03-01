import { CATEGORIES } from '../../lib/constants';
import type { PromptCategory } from '../../types';

interface CategorySelectorProps {
  selected: PromptCategory | null;
  onSelect: (category: PromptCategory) => void;
}

export function CategorySelector({ selected, onSelect }: CategorySelectorProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isSelected = selected === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`
              flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium
              border transition-all duration-300
              ${isSelected
                ? 'bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20'
                : 'bg-card border-border hover:border-primary/50 hover:bg-card/80'}
            `}
          >
            <Icon size={16} />
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}