import RecipeCard from "@/component/RecipeCard";
import Colors from "@/services/Colors";
import GlobalApi from "@/services/GlobalApi";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

import EmptySpace from "@/component/EmptySpace";
import BackButton from "../backIcon/backbuttton";

const RecipeByCategories = () => {
  const { categoryName, categoryId } = useLocalSearchParams();
  const [recipeList, setRecipeList] = useState();
  const [loading, setLoading] = useState(false);
  // console.log(categoryName);

  useEffect(() => {
    GetRecipeListByCategory();
  }, [categoryName]);

  const GetRecipeListByCategory = async () => {
    setLoading(true);
    const result = await GlobalApi.GetRecipeByCategories(categoryName);
    console.log("food", result.data);
    setRecipeList(result.data);
    setLoading(false);
  };

  return (
    <View
      style={{
        paddingTop: 50,
        paddingHorizontal: 20,
        backgroundColor: Colors.WHITE,
        height: "100%",
      }}
    >
      <BackButton />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: "outfit-bold", fontSize: 25 }}>
          Browse {categoryName} Recipes{" "}
        </Text>

        <FlatList
          data={recipeList}
          refreshing={loading}
          onRefresh={GetRecipeListByCategory}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          ListEmptyComponent={
            <EmptySpace
              height={300}
              weight={300}
              message={`Your ${categoryName} recipes will appear here..`}
            />
          }
          renderItem={({ item, index }) => (
            <View style={{ flex: 1 }}>
              <RecipeCard recipe={item} />
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default RecipeByCategories;
