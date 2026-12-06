import AxiosClient from "@/services/GlobalApi";
import axios from "axios";
import OpenAI from "openai";

const createUser = (data: User) => AxiosClient.post("/user", data);

// const GetUserByEmail = (email: string) => AxiosClient.get(`/user-lists?filters[email][$eq]=${email}`);

// const CreateNewUser = (data:any) => AxiosClient.post("/user",data);
// const UpdateUser = (uid: any, data:any) => AxiosClient.put("/user-lists/" + uid, { data:data });
// const GetCategoriesList = ()=> AxiosClient.get('categories?populate=*')
// const CreateNewRecipe = async (data: any) =>  await AxiosClient.post('/recipes', { data: data });
// const GetRecipeByCategories = async(categories:string)=> await AxiosClient.get(`/recipes?filters[category][$contains]=${categories}`);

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

const BASE_URL = "https://www.aigurulab.tech";

const GenerateAiImage = async (input: string) => {
  try {
    return await axios.post(
      `${BASE_URL}/api/generate-image`,
      {
        width: 1024,
        height: 1024,
        input: input,
        model: "sdxl",
      },
      {
        headers: {
          "x-api-key": process.env.EXPO_PUBLIC_AIGURULAB_API_KEY,
          "Content-Type": "application/json",
        },
      },
    );
  } catch (error) {
    console.log("AiguruLab Error Details:", error.response?.data); // 👈 Add this
    throw error;
  }
};

export default {
  createUser,
  AiModel,
  GenerateAiImage,
};
