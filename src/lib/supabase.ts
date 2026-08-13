import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  console.warn(
    '[CodePath Supabase Init]: Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Using placeholder configuration for Step 1.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
