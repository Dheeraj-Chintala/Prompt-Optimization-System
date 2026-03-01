import { useState, useCallback } from 'react';
import type { PromptCategory, ImageAnalysis } from '../types';
import { generateOptimizedPrompt, analyzeImageAndGeneratePrompt } from '../services/openrouter';
import { logPromptUsage } from '../services/supabase';
import toast from 'react-hot-toast';

export function usePromptGeneration() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [imageAnalysis, setImageAnalysis] = useState<ImageAnalysis | null>(null);

  const reset = useCallback(() => {
    setResult(null);
    setImageAnalysis(null);
  }, []);

  const generateTextPrompt = useCallback(async (text: string, category: PromptCategory) => {
    if (!text.trim()) {
      toast.error('Please enter some text first.');
      return;
    }

    setIsLoading(true);
    reset();

    try {
      const { prompt, error } = await generateOptimizedPrompt(text, category);

      if (error) {
        toast.error(error);
        return;
      }

      setResult(prompt);

      // Fire and forget logging
      logPromptUsage({
        category,
        input_type: 'text',
        prompt_length: prompt.length,
      });

      toast.success('Prompt generated successfully!');
    } catch (err: any) {
      toast.error(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [reset]);

  const generateImagePrompt = useCallback(async (base64Image: string) => {
    setIsLoading(true);
    reset();

    try {
      const { result: analysis, error } = await analyzeImageAndGeneratePrompt(base64Image);

      if (error || !analysis) {
        toast.error(error || 'Failed to analyze image.');
        return;
      }

      setImageAnalysis(analysis);
      setResult(analysis.reusablePrompt);

      // Fire and forget logging
      logPromptUsage({
        category: 'Image Generation',
        input_type: 'image',
        prompt_length: analysis.reusablePrompt.length,
      });

      toast.success('Image analyzed and prompt generated!');
    } catch (err: any) {
      toast.error(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [reset]);

  return {
    isLoading,
    result,
    imageAnalysis,
    generateTextPrompt,
    generateImagePrompt,
    reset,
  };
}
