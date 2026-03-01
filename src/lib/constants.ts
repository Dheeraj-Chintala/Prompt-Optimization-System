import { FileText, Image, Code, PenTool, Lightbulb, Wand2 } from 'lucide-react';
import type { PromptCategory } from '../types';

export const CATEGORIES: {
  id: PromptCategory;
  label: string;
  icon: any;
  description: string;
  color: string;
}[] = [
  {
    id: 'Notes Generation',
    label: 'Notes Generation',
    icon: FileText,
    description: 'Structure raw text into clear, organized notes with summaries and action items.',
    color: 'bg-blue-500/10 text-blue-500 dark:bg-blue-500/20',
  },
  {
    id: 'Image Generation',
    label: 'Image Generation',
    icon: Image,
    description: 'Transform ideas into detailed prompts for Midjourney, DALL-E, or Stable Diffusion.',
    color: 'bg-indigo-500/10 text-indigo-500 dark:bg-indigo-500/20',
  },
  {
    id: 'Code Generation',
    label: 'Code Generation',
    icon: Code,
    description: 'Create technical prompts for scaffolding, debugging, or explaining code.',
    color: 'bg-primary/10 text-primary dark:bg-primary/20',
  },
  {
    id: 'Content Writing',
    label: 'Content Writing',
    icon: PenTool,
    description: 'Optimize prompts for blogs, marketing copy, and social media posts.',
    color: 'bg-pink-500/10 text-pink-500 dark:bg-pink-500/20',
  },
  {
    id: 'Explanation/Simplification',
    label: 'Explain & Simplify',
    icon: Lightbulb,
    description: 'Generate prompts to break down complex topics using analogies and simple language.',
    color: 'bg-amber-500/10 text-amber-500 dark:bg-amber-500/20',
  },
  {
    id: 'Creative Writing',
    label: 'Creative Writing',
    icon: Wand2,
    description: 'Craft prompts for stories, world-building, and character development.',
    color: 'bg-violet-500/10 text-violet-500 dark:bg-violet-500/20',
  },
];
export const MODELS = {
  text: 'openai/gpt-4o-mini',
  vision: 'openai/gpt-4o-mini',
};
