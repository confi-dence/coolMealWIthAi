import Ingredient from "@/component/Ingredient";
import RecipeIntro from "@/component/RecipeIntro";
import RecipeSteps from "@/component/RecipeSteps";
import Colors from "@/services/Colors";
import { useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import BackButton from "../backIcon/backbuttton";

const index = () => {
  const { recipeData, favoriteId } = useLocalSearchParams();
  const recipe = JSON.parse(recipeData as string);

  console.log("--", recipe);

  return (
    <View
      style={{
        paddingTop: 50,
        paddingHorizontal: 20,
        backgroundColor: Colors.WHITE,
        height: "100%",
      }}
    >
      <View style={styles.containers}>
        <BackButton />
        <Text style={{ fontSize: 25, fontFamily: "outfit" }}>Details</Text>
      </View>

      <FlatList
        data={[]}
        renderItem={() => null}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <RecipeIntro
              recipe={recipe}
              favoriteId={favoriteId ? Number(favoriteId) : undefined}
            />
            <Ingredient ingredients={recipe?.ingredients} />
            <RecipeSteps steps={recipe.steps} />
          </View>
        }
      />
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  containers: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
