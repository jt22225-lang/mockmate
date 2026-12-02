import { createClient } from "@supabase/supabase-js";

// Set these in frontend/.env (see .env.example). The publishable key is safe in the browser; never put a secret key here.
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabasePublishableKey = process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error("Missing REACT_APP_SUPABASE_URL or REACT_APP_SUPABASE_PUBLISHABLE_KEY. Copy .env.example to .env and fill it in.");
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
