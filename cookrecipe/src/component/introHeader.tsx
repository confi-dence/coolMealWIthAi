import { useAuth } from "@/content/AuthProvider"; // 👈 Import useAuth
import { UserContent } from "@/content/UserContent";
import Colors from "@/services/Colors";
import { Image } from "@/ui/image";
import { useContext, useState } from "react";
import { Switch, Text, View } from "react-native";

export default function IntroHeader() {
  const { user } = useContext(UserContent); // Strapi User
  const { user: supabaseUser } = useAuth(); // Supabase User
  const [isEnabled, setIsEnabled] = useState(false);

  const displayName = user?.name || supabaseUser?.user_metadata?.full_name;

  const displayPicture =
    user?.picture ||
    supabaseUser?.user_metadata?.avatar_url ||
    "https://via.placeholder.com/150";

  console.log("Strapi User:", user);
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
          style={{ width: 45, height: 45, borderRadius: 99 }}
        />
        <Text style={{ fontFamily: "outfit-bold", fontSize: 20 }}>
          Hello, {displayName}
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          display: "flex",
          gap: 12,
        }}
      >
        <Text style={{ fontFamily: "outfit", fontSize: 16 }}>
          {isEnabled ? "Veg" : "Non-Veg"}
        </Text>
        <Switch value={isEnabled} onValueChange={setIsEnabled} />
      </View>
    </View>
  );
}
