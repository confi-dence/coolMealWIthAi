interface User {
  userName: string;
  email: string;
  picture?: string;
  id: number;
  created_at: string;
}

// interface UserResponse extends User {
//   id: number;
//   created_at: string;
// }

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
  // user: {
  //   id: userId;
  // };
  recipes: {
    id: number;
  };
}
