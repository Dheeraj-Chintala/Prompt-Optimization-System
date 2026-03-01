export type PromptCategory = 
  | 'Notes Generation'
  | 'Image Generation'
  | 'Code Generation'
  | 'Content Writing'
  | 'Explanation/Simplification'
  | 'Creative Writing';

export type InputType = 'text' | 'image';

export interface PromptLog {
  id?: string;
  category: string;
  input_type: InputType;
  created_at?: string;
  prompt_length: number;
}

export interface GenerationResult {
  prompt: string;
  error?: string;
}

export interface ImageAnalysis {
  scene: string;
  lighting: string;
  style: string;
  composition: string;
  mood: string;
  reusablePrompt: string;
}
