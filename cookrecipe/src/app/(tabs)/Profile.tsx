import { ImageIconPack } from "@/assets/images";
// import { useAuth } from "@/content/AuthProvider";
import { useAuth } from "@/content/AuthProvider";
import Colors from "@/services/Colors";
import GlobalApi from "@/services/GlobalApi";
import { Image } from "@/ui/image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";

import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CookbookScreen() {
  const { signOut, user, setUser } = useAuth();
  const rounter = useRouter();
  const { email } = useLocalSearchParams();
  const [username, setUsername] = useState();
  const [picture, setPicture] = useState();
  const displayPicture = user?.picture || "https://via.placeholder.com/150";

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

  const options = [
    {
      name: "Create New Recipes",
      icon: ImageIconPack.icon_1,
      path: "/(tabs)/Home",
    },
    {
      name: "My Recipes",
      icon: ImageIconPack.icon_3,
      path: "/(tabs)/Cookbook",
    },
    {
      name: " Browse More Recipes",
      icon: ImageIconPack.icon_2,
      path: "/(tabs)/Explore",
    },
    {
      name: "Logout",
      icon: ImageIconPack.logout,
      path: "logout",
    },
  ];

  const onOptionClick = async (option: any) => {
    if (option.path === "logout") {
      await signOut();
      rounter.replace("/Landing"); // Use your actual login route
      return;
    }
    rounter.push(option.path);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ fontFamily: "outfit-bold", fontSize: 30 }}>Profile</Text>
      <View style={{ display: "flex", marginTop: 20, alignItems: "center" }}>
        <Image
          source={displayPicture}
          style={{ width: 80, height: 80, borderRadius: 99 }}
        />
        <Text
          style={{ fontFamily: "outfit-bold", fontSize: 25, marginTop: 20 }}
        >
          {username}
        </Text>
        <Text
          style={{ fontFamily: "outfit", fontSize: 17, color: Colors.GRAY }}
        >
          {user?.email}
        </Text>
      </View>
      <FlatList
        style={{ marginTop: 25 }}
        data={options}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => {
              onOptionClick(item);
            }}
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 7,
              padding: 20,
            }}
          >
            <Image source={item.icon} style={{ width: 40, height: 40 }} />
            <Text style={{ fontFamily: "outfit", fontSize: 20 }}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { height: "100%", backgroundColor: Colors.WHITE, padding: 25 },
});
