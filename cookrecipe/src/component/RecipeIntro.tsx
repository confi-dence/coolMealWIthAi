import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import Colors from "@/services/Colors";
import { Image } from "@/ui/image";
// import Ionicons from "@expo/vector-icons/Ionicons";
import { Ionicons } from "@expo/vector-icons";

const RecipeIntro = ({ recipe }: any) => {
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
      <Text style={{ fontFamily: "outfit", marginTop: 7, fontSize: 25 }}>
        {recipe.recipeName}
      </Text>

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
            <Text style={styles.mainText}>{recipe?.serveTo} Cal</Text>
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
});
