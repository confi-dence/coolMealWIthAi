import Colors from "@/services/Colors";
import GlobalApi from "@/services/GlobalApi";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import RecipeCardHome from "./RecipeCardHome";

const LatestRecipes = () => {
  const [LatestRecipes, setLatestRecipes] = useState<any | null>([]);
  const rounter = useRouter();
  useEffect(() => {
    getRecentRecipes();
  }, []);
  const getRecentRecipes = async () => {
    const result = await GlobalApi.getRecentRecipes();
    console.log(result.data);
    setLatestRecipes(result.data);
  };
  return (
    <View
      style={{
        marginTop: 20,
        backgroundColor: Colors.WHITE,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontFamily: "outfit-bold",
        }}
      >
        Latest Recipes
      </Text>
      <FlatList
        data={LatestRecipes}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        // numColumns={2}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }: any) => (
          <View>
            <RecipeCardHome recipe={item} />
          </View>
        )}
      />
    </View>
  );
};

export default LatestRecipes;
