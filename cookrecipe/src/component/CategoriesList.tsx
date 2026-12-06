import Colors from "@/services/Colors";
import GlobalApi from "@/services/GlobalApi";
import { Image } from "@/ui/image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CategoriesList() {
  const router = useRouter();
  const [categoryList, setCategoryList] = useState([]);

  useEffect(() => {
    GetCategories();
  }, []);

  const GetCategories = async () => {
    const result = await GlobalApi.GetCategoriesList();

    console.log(result.data);
    setCategoryList(result?.data);
  };

  return (
    <View style={{ backgroundColor: Colors.WHITE }}>
      <Text style={styles.heading}>Category</Text>
      <FlatList
        data={categoryList}
        numColumns={4}
        scrollEnabled={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }: any) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/recipe-by-categories",
                params: {
                  categoryId: item.id,
                  categoryName: item?.name,
                },
              })
            }
            style={styles.categoriesContainer}
          >
            <Image
              source={{ uri: GlobalApi.getImageUrl(item?.image) }}
              style={{ width: 40, height: 40, borderRadius: 8 }}
            />
            <Text style={{ fontFamily: "outfit", marginTop: 3 }}>
              {item?.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontFamily: "outfit-bold",
    fontSize: 17,
    marginTop: 20,
  },
  categoriesContainer: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    marginTop: 8,
  },
});
