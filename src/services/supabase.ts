import { createClient } from '@supabase/supabase-js';
import type { PromptLog } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Create a mock client if credentials are missing so the app doesn't crash
const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Logs prompt generation usage to Supabase if configured.
 * Does not throw errors to ensure UX is never blocked by logging failures.
 */
export async function logPromptUsage(log: Omit<PromptLog, 'id' | 'created_at'>): Promise<void> {
  if (!supabase) {
    console.warn('Supabase not configured. Skipping prompt log.');
    return;
  }

  try {
    const { error } = await supabase
      .from('prompt_logs')
      .insert([log]);

    if (error) {
      console.error('Failed to log prompt usage:', error.message);
    }
  } catch (err) {
    console.error('Unexpected error logging prompt usage:', err);
  }
}
