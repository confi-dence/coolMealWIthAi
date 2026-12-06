import RecipeCard from "@/component/RecipeCard";
import GlobalApi from "@/services/GlobalApi";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { colors } from "react-native-elements";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreScreen() {
  const [recipeList, setRecipeList] = useState();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    GetAllRecipes();
  }, []);

  const GetAllRecipes = async () => {
    const result = await GlobalApi.GetAllRecipeList();

    console.log(result?.data);
    setRecipeList(result?.data);
  };

  // setCategoryList(result?.data);
  return (
    <SafeAreaView
      style={{
        paddingHorizontal: 20,
        backgroundColor: colors.white,
        height: "100%",
      }}
    >
      <Text style={{ fontFamily: "outfit-bold", fontSize: 30 }}>Explore</Text>

      <FlatList
        data={recipeList}
        refreshing={loading}
        onRefresh={GetAllRecipes}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        renderItem={({ item, index }) => (
          <View style={{ flex: 1 }}>
            <RecipeCard recipe={item} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
