import Colors from "@/services/Colors";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

const RecipeCardHome = ({ recipe }: any) => {
  const rounter = useRouter();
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
        source={{
          uri: recipe?.recipeImage,
        }}
        style={{ width: 200, height: 150, borderRadius: 8 }}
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
            style={{ color: Colors.WHITE, fontSize: 16, fontFamily: "outfit" }}
          >
            {recipe.recipeName}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default RecipeCardHome;
