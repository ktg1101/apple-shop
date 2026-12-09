// Boundary for server-side database, Auth and Storage work. Add credentials only in Vercel/local env.
import { createClient } from "@supabase/supabase-js";
export function createSupabaseServerClient() {
 const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
 if (!url || !key) return null;
 return createClient(url, key, { auth: { persistSession: false } });
}
