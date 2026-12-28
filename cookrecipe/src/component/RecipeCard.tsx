import Colors from "@/services/Colors";
import { Image } from "@/ui/image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

// import { Colors } from "../../example/src/constants/theme";

const RecipeCard = ({ recipe, favoriteId }: any) => {
  const rounter = useRouter();
  const [cardList, setCarList] = useState<any>();
  return (
    <TouchableOpacity
      onPress={() =>
        rounter.push({
          pathname: "/recipe-details",
          params: {
            recipeData: JSON.stringify(recipe),
          },
        })
      }
      style={{ margin: 5 }}
    >
      <Image
        source={{ uri: recipe?.recipeImage }}
        style={{ width: "100%", height: 220, borderRadius: 20 }}
      />

      <LinearGradient
        // Background Linear Gradient
        colors={[
          "transparent",
          "rgba(0,0,0,0.8)",
          "rgba(0,0,0,0.8)",
          "rgba(0,0,0,0.8)",
        ]}
        style={{
          position: "absolute",
          bottom: 0,
          padding: 10,
          width: "100%",
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
      >
        <View>
          <Text
            style={{ color: Colors.WHITE, fontSize: 18, fontFamily: "outfit" }}
          >
            {recipe.recipeName}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default RecipeCard;
