import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zpuumbfzfskqzqxqkmvv.supabase.co';
const supabasePublishableKey = 'sb_publishable_Q6T9hfhQs8ZgeQ-OJsc2zQ_9aSX3Rj9';

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);