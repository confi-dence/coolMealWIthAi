import { useAuth } from "@/content/AuthProvider"; // 👈 Import useAuth
import Colors from "@/services/Colors";
import { Image } from "@/ui/image";
import { useState } from "react";
import { Switch, Text, View } from "react-native";

export default function IntroHeader() {
  const { user: supabaseUser } = useAuth(); // Supabase User
  const [isEnabled, setIsEnabled] = useState(false);

  const displayName = supabaseUser?.user_metadata?.full_name
    .trim()
    .split(/\s+/)[0];

  const displayPicture =
    supabaseUser?.user_metadata?.avatar_url ||
    "https://via.placeholder.com/150";
  console.log("Supabase User:", supabaseUser);

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        display: "flex",
        gap: 8,
        justifyContent: "space-between",
        backgroundColor: Colors.WHITE,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          display: "flex",
          gap: 8,
        }}
      >
        <Image
          source={{ uri: displayPicture }}
          style={{ width: 35, height: 35, borderRadius: 99 }}
        />
        <Text style={{ fontFamily: "outfit-bold", fontSize: 20 }}>
          Hi, {displayName}
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          display: "flex",
          gap: 10,
        }}
      >
        <Text style={{ fontFamily: "outfit", fontSize: 15 }}>
          {isEnabled ? "Veg" : "Non-Veg"}
        </Text>
        <Switch value={isEnabled} onValueChange={setIsEnabled} />
      </View>
    </View>
  );
}
