// import { useAuth } from "@/content/AuthProvider"; // 👈 Import useAuth
import { useAuth } from "@/content/AuthProvider";
import Colors from "@/services/Colors";
import GlobalApi from "@/services/GlobalApi";
import { Image } from "@/ui/image";
import { useEffect, useState } from "react";
import { Switch, Text, View } from "react-native";

export default function IntroHeader() {
  const { user, setUser } = useAuth();
  const [isEnabled, setIsEnabled] = useState(false);
  const [username, setUsername] = useState<string | undefined>();
  const [picture, setPicture] = useState();
  const displayName = username?.trim().split(/\s+/)[0];

  useEffect(() => {
    getUserDetails();
  }, [user?.email]);

  const getUserDetails = async () => {
    if (!user?.email) return;

    const result = await GlobalApi.getUserByemail(user.email);
    if (!result?.data) return;

    console.log("user details", result.data);
    setUsername(result.data.userName);
    setPicture(result.data.picture);
    setUser(result.data);
  };

  const displayPicture = picture || "https://via.placeholder.com/150";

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
          Hi, {displayName || "User"}!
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
