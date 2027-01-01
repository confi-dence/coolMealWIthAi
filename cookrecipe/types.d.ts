interface CreateUser {
  id: number;
  email: string;
  userName?: string;
  picture?: string;
  created_at?: string;
  credit?: number;
}
interface User extends CreateUser {}
interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: AuthUser;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface CategoryList {
  id: number;
  name: string;
  image: string;
  created_at: string;
}
interface ingredient {
  icon: string;
  ingredient: string;
  quantity: string;
}
interface createRecipe {
  recipeName: string;
  description: string;
  calories: number;
  category: string[];
  cookTime: number;
  serveTo: number;
  imagePrompt: string;
  recipeImage: string;
  ingredients: ingredient[];
  steps: string[];
  videoUrl: string;
  user: {
    id: number;
  };
}
interface GetAllRecipes extends createRecipe {}

interface favoriteRecipe {
  user: {
    id: number;
  };
  recipes: {
    id: number;
  };
}
