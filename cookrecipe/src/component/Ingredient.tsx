import Colors from "@/services/Colors";
import { FlatList, StyleSheet, Text, View } from "react-native";

const Ingredient = ({ ingredients }: any) => {
  return (
    <View style={{ marginTop: 15 }}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontFamily: "outfit-bold", fontSize: 20 }}>
          Ingredient
        </Text>
        <Text style={{ fontFamily: "outfit", fontSize: 16 }}>
          {ingredients?.length} Items
        </Text>
      </View>

      <FlatList
        // style={{ maxHeight: 280 }}
        data={ingredients}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 7,
                padding: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 20,
                  padding: 5,
                  backgroundColor: Colors.SECONDARY,
                  borderRadius: 99,
                }}
              >
                {" "}
                {item?.icon}
              </Text>
              <Text style={{ fontFamily: "outfit", fontSize: 18 }}>
                {item?.ingredient}
              </Text>
            </View>
            <Text
              style={{ fontFamily: "outfit", fontSize: 20, color: Colors.GRAY }}
            >
              {" "}
              {item?.quantity}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default Ingredient;

const styles = StyleSheet.create({});
