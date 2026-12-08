import { ImageIconPack } from "@/assets/images";
import Colors from "@/services/Colors";

import { UserContent } from "@/content/UserContent";
import GlobalApi from "@/services/GlobalApi";
import Prompts from "@/services/prompt";
import { Image } from "@/ui/image";
import { useRouter } from "expo-router";
import { useContext, useRef, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ActionSheet, { ActionSheetRef } from "react-native-actions-sheet";
import Button from "./Button";
import LoadingDialog from "./LoadingDialog";

const CreateRecipe = () => {
  const [userInput, setUserInput] = useState<string>();
  const [recipeOptions, setRecipeOptions] = useState<any | null>([]);
  const [loading, setLoading] = useState(false);
  const [openLoading, setOpenLoading] = useState(false);
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const { user } = useContext(UserContent);
  console.log(user);
  const router = useRouter();
  const DEFAULT_RECIPE_IMAGE =
    "https://firebasestorage.googleapis.com/v0/b/projects-2025-71366.firebasestorage.app/o/ai-guru-lab-images%2F1794484634397.png?alt=media&token=7fe5ed04-11e1-4385-8044-45c2f4c1831c";

  const OnGenerate = async () => {
    if (!userInput) {
      Alert.alert("please nter details");
      return;
    }

    setLoading(true);

    const result = await GlobalApi.AiModel(
      userInput + Prompts.GENERATE_Recipe_OPTION_PROMPT,
    );

    const content = result?.choices[0].message?.content;

    console.log(result?.choices[0].message);

    if (content) {
      let cleanContent = content.replace(/```json/g, "").replace(/```/g, "");
      const startIndex = cleanContent.indexOf("[");
      const endIndex = cleanContent.lastIndexOf("]");

      if (startIndex !== -1 && endIndex !== -1) {
        cleanContent = cleanContent.substring(startIndex, endIndex + 1);
      }
      const parsedContent = JSON.parse(cleanContent.trim());

      setRecipeOptions(
        Array.isArray(parsedContent)
          ? parsedContent
          : parsedContent.recipes
            ? parsedContent.recipes
            : [parsedContent],
      );
    }

    setLoading(false);

    actionSheetRef.current?.show();
  };

  const GenerateCompleteRecipe = async (option: any) => {
    actionSheetRef.current?.hide();
    await new Promise((resolve) => setTimeout(resolve, 400));
    setOpenLoading(true);

    try {
      const PROMPT =
        "RecipeName:" +
        option.recipeName +
        "Description:" +
        option.description +
        Prompts.GENERATE_COMPLETE_RECIPE_PROMPT;
      const result = await GlobalApi.AiModel(PROMPT);

      const content: any = result?.choices[0].message?.content;
      const JSONContent: any = JSON.parse(content);
      console.log("imagePromt", JSONContent.imagePrompt);

      const imageUrl = await GenerateRecipeImage(JSONContent.imagePrompt);

      const insertedRecordResult = await SaveTodb(JSONContent, imageUrl);

      console.log("Saved Data Result:", insertedRecordResult);

      router.push({
        pathname: "/recipe-details",
        params: {
          recipeData: JSON.stringify(insertedRecordResult),
        },
      });
    } catch (error) {
      console.error("Failed to generate complete recipe flow:", error);
      Alert.alert("Error", "Something went wrong generating your recipe.");
    } finally {
      setOpenLoading(false);
    }
  };

  // const GenerateRecipeImage = async (
  //   imagePrompt: string,
  // ): Promise<string | null> => {
  //   try {
  //     const result = await GlobalApi.GenerateAiImage(imagePrompt);

  //     return result?.data?.image || DEFAULT_RECIPE_IMAGE;
  //   } catch (error: any) {
  //     console.log(
  //       "Image generation failed:",
  //       error.response?.data || error.message,
  //     );

  //     return DEFAULT_RECIPE_IMAGE;
  //   }
  // };

  const GenerateRecipeImage = async (imagePrompt: string): Promise<string> => {
    try {
      const result = await GlobalApi.GenerateAiImage(imagePrompt);
      console.log("Cloudflare image generated:", !!result);
      console.log("Image data:", result?.substring(0, 40));
      // GenerateAiImage already returns a data URI string
      return result || DEFAULT_RECIPE_IMAGE;
    } catch (error: any) {
      console.log(
        "Image generation failed:",
        error.response?.data || error.message,
      );

      return DEFAULT_RECIPE_IMAGE;
    }
  };

  const SaveTodb = async (content: any, imageUrl: string) => {
    const data = {
      recipeName: content.recipeName,
      description: content.description,
      calories: content.calories,
      category: content.category,
      cookTime: content.cookTime,
      serveTo: content.serveTo,
      imagePrompt: content.imagePrompt,
      recipeImage: imageUrl || DEFAULT_RECIPE_IMAGE,
      ingredients: content.ingredients,
      steps: content.steps,
      user: {
        id: Number(user?.id),
      },
    };
    const userData = {
      name: user?.name,
      email: user?.email,
      picture: user?.picture,
      credits: user?.credits - 1,
      pref: null,
    };
    const result = await GlobalApi.CreateNewRecipe(data);
    const savedRecipeData = result?.data ? result.data : result;

    console.log("Saved Data Result:", result?.data);

    return result?.data;
  };
  //   const SaveTodb = async (content: any, imageUrl: string) => {
  //   const data = { ...content };

  //   // Do not send the generated image as Base64.
  //   delete data.recipeImage;

  //   // Remove any invalid locale supplied by the AI response.
  //   if (data.locale == null || data.locale === "null") {
  //     delete data.locale;
  //   }

  //   console.log("Recipe locale before saving:", data.locale);

  //   const result = await GlobalApi.CreateNewRecipe(data);

  //   return result.data;
  // };
  return (
    <View style={styles.Container}>
      <Image source={ImageIconPack.FreePan} style={styles.panImage} />
      <Text style={styles.heading}>
        Warm up your stove, and let's get cooking!
      </Text>
      <Text style={styles.subheading}>Make something for your Love!</Text>
      <TextInput
        placeholder="What yo want to craete? Add ingredient etc"
        multiline={true}
        numberOfLines={3}
        style={styles.textInput}
        onChangeText={(value) => setUserInput(value)}
      />
      <Button
        label={"Generate Recipe"}
        onPress={() => OnGenerate()}
        icon={"sparkles"}
        loading={loading}
      />
      <LoadingDialog visible={openLoading} />

      <ActionSheet ref={actionSheetRef}>
        <View style={styles.actionSheetContainer}>
          <Text style={styles.heading}>Select Recipe</Text>
          <View>
            {recipeOptions?.map((item: any, index: any) => (
              <TouchableOpacity
                onPress={() => GenerateCompleteRecipe(item)}
                key={index}
                style={styles.recipeOptionContainer}
              >
                <Text style={{ fontFamily: "outfit-bold", fontSize: 16 }}>
                  {item?.recipeName}
                </Text>
                <Text
                  style={{
                    fontFamily: "outfit",
                    fontSize: 16,
                    color: Colors.GRAY,
                  }}
                >
                  {item?.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ActionSheet>
    </View>
  );
};

export default CreateRecipe;

const styles = StyleSheet.create({
  Container: {
    marginTop: 10,
    padding: 15,
    backgroundColor: Colors.SECONDARY,
    borderRadius: 25,
    display: "flex",
    alignItems: "center",
    // justifyContent:"center"
  },
  panImage: {
    width: 80,
    height: 80,
  },
  heading: {
    fontFamily: "outfit",
    fontSize: 23,
    textAlign: "center",
  },
  subheading: {
    fontFamily: "outfit",
    fontSize: 16,
    textAlign: "center",
    marginTop: 6,
  },
  textInput: {
    color: "#000000",
    backgroundColor: Colors.WHITE,
    width: "100%",
    borderRadius: 15,
    height: 120,
    marginTop: 8,
    padding: 15,
    fontSize: 16,
    textAlignVertical: "top",
  },
  actionSheetContainer: {
    padding: 25,
  },

  recipeOptionContainer: {
    padding: 15,
    borderWidth: 0.2,
    borderRadius: 15,
    marginTop: 15,
  },
});
