
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://nnvtbmsmxyuoycqwydny.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_wbBcFuv6yOH84WwWdf-vDg_IahE-JoW";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);
