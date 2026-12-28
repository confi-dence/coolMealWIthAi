import { ImageIconPack } from "@/assets/images";
import { useAuth } from "@/content/AuthProvider";
import Colors from "@/services/Colors";
import { Image } from "@/ui/image";
import { useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CookbookScreen() {
  const { user: supabaseUser, signOut } = useAuth();
  const rounter = useRouter();
  const displayPicture =
    supabaseUser?.user_metadata?.avatar_url ||
    "https://via.placeholder.com/150";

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
          {supabaseUser?.user_metadata?.full_name}
        </Text>
        <Text
          style={{ fontFamily: "outfit", fontSize: 17, color: Colors.GRAY }}
        >
          {supabaseUser?.email}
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
