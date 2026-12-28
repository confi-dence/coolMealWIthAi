import EmptySpace from "@/component/EmptySpace";
import RecipeCard from "@/component/RecipeCard";
import Colors from "@/services/Colors";
import GlobalApi from "@/services/GlobalApi";
import Ionicons from "@expo/vector-icons/Ionicons";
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
  const [recipeList, setRecipeList] = useState();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const [saverecipe, setSavedRecipe] = useState();
  useEffect(() => {
    getUSerRecipes();
  }, []);
  const getUSerRecipes = async () => {
    setLoading(true);
    const result = await GlobalApi.GetAllRecipesByUserId();
    console.log(result?.data);
    setRecipeList(result?.data);
    setLoading(false);
  };

  const savedUserReipeList = async () => {
    setLoading(true);

    const result = await GlobalApi.getFavoriteRecipeByUserID();

    const savedRecipes = result?.data?.map((item: any) => item.recipes);
    console.log(savedRecipes);
    setSavedRecipe(savedRecipes);
    setLoading(false);
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Cookbook</Text>
      <View style={[styles.tabContainer, { marginBottom: 6, gap: 10 }]}>
        <TouchableOpacity
          onPress={() => {
            (setActiveTab(1), getUSerRecipes());
          }}
          style={[styles.tabContainer, { opacity: activeTab == 1 ? 1 : 0.4 }]}
        >
          <Ionicons name="sparkles-sharp" size={24} color="black" />
          <Text style={styles.tabText}>My Recipe</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setActiveTab(2);
            savedUserReipeList();
          }}
          style={[styles.tabContainer, { opacity: activeTab == 2 ? 1 : 0.4 }]}
        >
          <Ionicons name="bookmark" size={24} color="black" />
          <Text style={styles.tabText}>Saved Recipe</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={activeTab === 1 ? recipeList : saverecipe}
        refreshing={loading}
        onRefresh={activeTab === 1 ? getUSerRecipes : savedUserReipeList}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        renderItem={({ item, index }) => (
          <View style={{ flex: 1 }}>
            <RecipeCard recipe={item} />
          </View>
        )}
        ListEmptyComponent={
          <EmptySpace
            height={300}
            weight={300}
            title={activeTab === 1 ? "No Recipes Yet!" : "No Saved Recipes!"}
            message={
              activeTab === 1
                ? "Start creating delicious recipes and they will appear here."
                : "You haven't saved any recipes yet. Explore and bookmark your favourites!"
            }
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.WHITE,
    height: "100%",
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 35,
    fontFamily: "outfit-bold",
  },
  tabContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    padding: 4,
  },
  tabText: {
    fontFamily: "outifit",
    fontSize: 20,
  },
});
