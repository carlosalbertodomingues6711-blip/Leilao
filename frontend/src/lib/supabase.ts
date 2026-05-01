import { createClient } from '@supabase/supabase-js';

// URL OFICIAL DEFINITIVA: einuwhbvilpfaweiwcvm (f)
const supabaseUrl = 'https://einuwhbvilpfaweiwcvm.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpbnV3aGJ2aWxwZmF3ZWl3Y3ZtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzU2OTUyMiwiZXhwIjoyMDkzMTQ1NTIyfQ.gG7sPAP5IguzwUXevfL3tzhRvC7Gf9diThPpskr9LNE';

export const supabase = createClient(supabaseUrl, supabaseKey);
