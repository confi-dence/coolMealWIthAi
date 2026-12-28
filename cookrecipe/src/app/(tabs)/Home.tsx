import CategoriesList from "@/component/CategoriesList";
import CreateRecipe from "@/component/CreateRecipe";
import IntroHeader from "@/component/introHeader";
import LatestRecipes from "@/component/LatestRecipes";
import Colors from "@/services/Colors";
import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.WHITE }}
      // edges={["top", "left", "right"]}
    >
      <FlatList
        data={[]}
        showsVerticalScrollIndicator={false}
        renderItem={() => null}
        ListHeaderComponent={
          <ScrollView style={{ backgroundColor: Colors.WHITE, marginTop: 20 }}>
            <View
              style={{
                marginHorizontal: 20,
                flex: 1,
              }}
            >
              {/* Intro */}
              <IntroHeader />

              {/* Recipe Generator */}
              <CreateRecipe />
              {/* Category */}

              <CategoriesList />
              <LatestRecipes />
            </View>
          </ScrollView>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
