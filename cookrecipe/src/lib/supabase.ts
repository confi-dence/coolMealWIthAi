import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUri = process.env.EXPO_PUBLIC_SUPERBASE_URI;
const supabasePublishedKey = process.env.EXPO_PUBLIC_SUPERBASE_PUBLISHED_KEY;

if (!supabaseUri || !supabasePublishedKey) {
  throw new Error("Please provide valid Supabase environment variables");
}

export const supabase = createClient(supabaseUri, supabasePublishedKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    flowType: "pkce",
  },
});
