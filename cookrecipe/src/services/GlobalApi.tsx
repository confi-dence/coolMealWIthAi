import { supabase } from "@/lib/supabase";
import axios from "axios";
import OpenAI from "openai";
import { Platform } from "react-native";
const IS_PHYSICAL_DEVICE = true;
const USE_LIVE_SERVER = __DEV__ ? false : true;
const getBaseUrl = () => {
  if (USE_LIVE_SERVER) {
    return process.env.EXPO_PUBLIC_PRODUCTION;
  } else {
    if (IS_PHYSICAL_DEVICE) {
      return process.env.EXPO_PUBLIC_PHYSICAL;
    }

    return Platform.OS === "android"
      ? process.env.EXPO_PUBLIC_ANDROID
      : process.env.EXPO_PUBLIC_IOS;
  }
};

export const getImageUrl = (image?: string | null) => {
  if (!image) return undefined;

  // Support complete image URLs
  if (image.startsWith("http")) return image;

  // Remove /api/v1 from the backend URL
  const serverUrl = getBaseUrl()?.replace(/\/api\/v1\/?$/, "");

  return `${serverUrl}${image.startsWith("/") ? image : `/${image}`}`;
};

// Create an Axios instance with the base URL and headers

const AxiosClient = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

AxiosClient.interceptors.request.use(async (config) => {
  console.log("Request URL:", config.baseURL, config.url);

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }

  return config;
});

// Add a response interceptor to log errors

AxiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("Connection error:", error.message);
    console.log("Response:", error.response?.data);
    console.log("Status:", error.response?.status);
    return Promise.reject(error);
  },
);

// const GetRecipeByCategories = async(categories:string)=> await AxiosClient.get(`/recipes?filters[category][$contains]=${categories}`);

// Create User
const createUser = async (data: User) => await AxiosClient.post("user", data);

// Login User
const loginUser = async () => await AxiosClient.post("user/login");

// Get Categories List
const GetCategoriesList = async (data: CategoryList) =>
  await AxiosClient.get("categories", { params: { data: data } });

// Get Recipe By Category

const GetRecipeByCategories = async (categoryName: string) =>
  await AxiosClient.get(`recipes/${categoryName}`);

// get Categories by id

const GetCategoriesById = async (categoryId: number) =>
  await AxiosClient.get(`categories/${categoryId}`);

// save recipe
const CreateNewRecipe = async (data: createRecipe) =>
  await AxiosClient.post("recipes", data);
//Get all Recipes
const GetAllRecipeList = async (recipesList: GetAllRecipes) =>
  await AxiosClient.get("recipes/getRecipes", {
    params: { data: recipesList },
  });

//get recet recipes
const getRecentRecipes = async () =>
  await AxiosClient.get(`recipes/recent/user`, {
    params: {
      startPage: 0,
      endPage: 0,
      size: 5,
    },
  });
// get RecipeVideoData

const GetRecipeVideoData = async (recipeId: number) =>
  await AxiosClient.get(`recipes/${recipeId}/video-data`);

// get all recipes by userId

const GetAllRecipesByUserId = async () =>
  await AxiosClient.get(`recipes/allrecipes/userId`);

// post

const postFavoriteRecipe = async (data: favoriteRecipe) =>
  await AxiosClient.post(`favourite-recipes`, data);

//delete

const deleteFavoriteRecipe = async (id: number) =>
  await AxiosClient.delete(`favourite-recipes/delete/${id}`);

// get
const getFavoriteRecipeByUserID = async () =>
  await AxiosClient.get(`favourite-recipes/userId`);

// Ai

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.EXPO_PUBLIC_OPENROUTER_API_KEY,
});

const AiModel = async (prompt: string) => {
  const response = await openai.chat.completions.create({
    model: "openrouter/free",
    messages: [
      {
        role: "user" as const,
        content: prompt,
      },
    ],
    response_format: { type: "json_object" },
  });
  return response;
};

// const BASE_URL = "https://www.aigurulab.tech";

// // Ai genrateImage

// const GenerateAiImage = async (input: string) => {
//   try {
//     return await axios.post(
//       `${BASE_URL}/api/generate-image`,
//       {
//         width: 1024,
//         height: 1024,
//         input: input,
//         model: "sdxl",
//       },
//       {
//         headers: {
//           "x-api-key": process.env.EXPO_PUBLIC_AIGURULAB_API_KEY,
//           "Content-Type": "application/json",
//         },
//       },
//     );
//   } catch (error) {
//     console.log("AiguruLab Error Details:", error.response?.data); // 👈 Add this
//     throw error;
//   }
// };

const ACCOUNT_ID = process.env.EXPO_PUBLIC_CLOUDFLARE_ACCOUNT_ID;
const API_TOKEN = process.env.EXPO_PUBLIC_CLOUDFLARE_API_TOKEN;

const BASE_URL = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-schnell`;

const GenerateAiImage = async (input: string) => {
  try {
    const response = await axios.post(
      BASE_URL,
      {
        prompt: input,
        steps: 4,
      },
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json",
        },
        responseType: "json",
      },
    );

    return `data:image/jpeg;base64,${response.data.result.image}`;
  } catch (error: any) {
    console.log(
      "Cloudflare Image Error:",
      error.response?.data || error.message,
    );

    return null;
  }
};

//Export

export default {
  createUser,
  AiModel,
  GenerateAiImage,
  loginUser,
  GetCategoriesList,
  CreateNewRecipe,
  getImageUrl,
  GetRecipeByCategories,
  GetCategoriesById,
  GetRecipeVideoData,
  GetAllRecipeList,
  getRecentRecipes,
  GetAllRecipesByUserId,
  postFavoriteRecipe,
  deleteFavoriteRecipe,
  getFavoriteRecipeByUserID,
};
