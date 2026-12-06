import Colors from "@/services/Colors";
import { FlatList, StyleSheet, Text, View } from "react-native";

const RecipeSteps = ({ steps }: any) => {
  return (
    <View style={{ marginTop: 15 }}>
      <Text style={{ fontFamily: "outfit-bold", fontSize: 20 }}>
        RecipeSteps
      </Text>

      <FlatList
        data={steps}
        renderItem={({ item, index }) => (
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              gap: 7,
              alignItems: "center",
              marginTop: 6,
              padding: 10,
              borderRadius: 15,
              borderWidth: 0.3,
            }}
          >
            <Text
              style={[
                styles.text,
                { padding: 10, backgroundColor: Colors.SECONDARY, width: 40 },
              ]}
            >
              {index + 1}
            </Text>
            <Text style={[styles.text, { flex: 1 }]}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default RecipeSteps;

const styles = StyleSheet.create({
  text: {
    fontFamily: "outfit",
    fontSize: 18,
  },
});
