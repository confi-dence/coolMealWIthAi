import { createClient } from "@supabase/supabase-js";

const superbaseUri = process.env.EXPO_PUBLIC_SUPERBASE_URI;
const superbasePublishedKey = process.env.EXPO_PUBLIC_SUPERBASE_PUBLISHED_KEY;

if (!superbaseUri || !superbasePublishedKey) {
  throw new Error("please provide valid keysin the env");
}

export const supabase = createClient(superbaseUri, superbasePublishedKey);
