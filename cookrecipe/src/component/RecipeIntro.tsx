import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import Colors from "@/services/Colors";
import { Image } from "@/ui/image";

import { useAuth } from "@/content/AuthProvider";
import GlobalApi from "@/services/GlobalApi";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
const RecipeIntro = ({ recipe }: any) => {
  const [saved, setSaved] = useState(false);

  const [favoriteId, setFavoriteId] = useState<number | null>(null);
  const { user } = useAuth();
  const userId = user?.id;

  useEffect(() => {
    const checkIfRecipeIsSaved = async () => {
      if (!recipe?.id || !userId) {
        setSaved(false);
        setFavoriteId(null);
        return;
      }

      try {
        const result = await GlobalApi.getFavoriteRecipeByUserID();

        const favorite = result?.data?.find(
          (item: any) => item.recipes?.id === recipe.id,
        );

        if (favorite) {
          setSaved(true);
          setFavoriteId(favorite.id);
        } else {
          setSaved(false);
          setFavoriteId(null);
        }
      } catch (error) {
        console.log("Error loading favorite:", error);
      }
    };

    checkIfRecipeIsSaved();
  }, [recipe?.id, userId]);

  const SaveRecipe = async () => {
    try {
      const result = await GlobalApi.postFavoriteRecipe({
        recipes: {
          id: recipe.id,
        },
      });
      const data = result.data;
      console.log("Recipe saved successfully:", data);

      setFavoriteId(data.id);
      setSaved(true);
      Alert.alert("Saved!", "Recipe Saved in your cookbook!");
    } catch (error) {
      console.log("Error saving recipe:", error);
    }
  };

  const DeleteRecipe = async () => {
    if (!favoriteId) return; // Prevent sending /delete/null
    try {
      const result = await GlobalApi.deleteFavoriteRecipe(favoriteId);
      console.log("Sucefully delected faouriter recipe of id: ", favoriteId);

      setFavoriteId(null);
      setSaved(false);
    } catch (error) {
      console.log("Error deleting recipe:", error);
    }
  };
  return (
    <View style={{ paddingTop: 20 }}>
      <View>
        <Image
          source={{
            uri: recipe?.recipeImage.replace(
              "ai-guru-lab-images/",
              "ai-guru-lab-images%2f",
            ),
          }}
          style={{ width: "100%", height: 240, borderRadius: 20 }}
        />
        <TouchableOpacity
          style={{
            position: "absolute",
            // bottom: "50%",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            // padding: 10,
            width: "100%",
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
          }}
        >
          <Ionicons name="play-circle" size={50} color="white" />
        </TouchableOpacity>
      </View>
      <View style={styles.headerContainer}>
        <Text
          style={{
            fontFamily: "outfit",
            marginTop: 7,
            fontSize: 25,
            width: "85%",
          }}
        >
          {recipe.recipeName}
        </Text>
        {saved ? (
          <TouchableOpacity onPress={() => DeleteRecipe()}>
            <Ionicons name={"bookmark"} size={24} color="black" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => SaveRecipe()}>
            <Ionicons name={"bookmark-outline"} size={24} color="black" />
          </TouchableOpacity>
        )}
      </View>

      <Text style={{ fontFamily: "outfit-bold", fontSize: 20, marginTop: 7 }}>
        Description
      </Text>

      <Text
        style={{
          fontFamily: "outfit",
          fontSize: 17,
          marginTop: 3,
          color: Colors.GRAY,
        }}
      >
        {recipe.description}
      </Text>

      <View
        style={{
          marginTop: 15,
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 5,
        }}
      >
        <View style={styles.featureContainer}>
          <Ionicons name="leaf" size={18} color={Colors.PRIMARY} />

          <View>
            <Text style={styles.mainText}>{recipe?.calories} Cal</Text>
            <Text>Calories</Text>
          </View>
        </View>
        <View style={styles.featureContainer}>
          <Ionicons name="timer" size={18} color={Colors.PRIMARY} />

          <View>
            <Text style={styles.mainText}>{recipe?.cookTime} Min</Text>
            <Text>Time</Text>
          </View>
        </View>
        <View style={styles.featureContainer}>
          <Ionicons name="people-sharp" size={18} color={Colors.PRIMARY} />

          <View>
            <Text style={styles.mainText}>{recipe?.serveTo} ppl</Text>
            <Text>Serve</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default RecipeIntro;

const styles = StyleSheet.create({
  featureContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    flex: 1,
    justifyContent: "center",
    height: 60,
    backgroundColor: Colors.SECONDARY,
    borderRadius: 15,
  },
  mainText: {
    fontFamily: "outfit",
    fontSize: 18,
    color: Colors.PRIMARY,
  },
  headerContainer: {
    display: "flex",
    flexDirection: "row",
    // flexWrap: "nowrap",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
