import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { hasSupabaseConfig, serverEnv } from "@/server/lib/env";

let client: SupabaseClient | null = null;

export const getSupabaseAdmin = (): SupabaseClient | null => {
  if (!hasSupabaseConfig) {
    return null;
  }

  if (!client) {
    client = createClient(serverEnv.SUPABASE_URL!, serverEnv.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });
  }

  return client;
};

