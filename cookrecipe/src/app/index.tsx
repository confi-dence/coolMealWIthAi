// import { supabase } from "@/lib/supabase";
import { Redirect } from "expo-router";

import { StyleSheet } from "react-native";

export default function Index() {
  return <Redirect href="/Landing" />;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
