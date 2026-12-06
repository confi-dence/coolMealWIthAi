export default {
  GENERATE_Recipe_OPTION_PROMPT: `Depends on user instruction create 3 different Recipe variant with Recipe Name with Emoji,
2 line description and main ingredient list in JSON format with field recipeName,description,ingredients (without size) only`,

  GENERATE_COMPLETE_RECIPE_PROMPT: `
  - As per recipe Name and Description, Give me all list of ingredients as ingredient,
  - emoji icons for each ingredient as icon, quantity as quantity, along with detail step by step recipe as steps
  - Total Calories as calories (only number), Minutes to cook as cookTime and serving number as serveTo
  - realistic image Text prompt as per recipe as imagePrompt
  - Give me category List for recipe from [Breakfast, Lunch, Dinner, Salad, Dessert, FastFood, Drink, Cake]
  - Give me response in JSON format only
  - Do not generate user, user_id, or recipe_id. These will be handled automatically by my backend.
  - Make ingredients an array of objects containing icon, ingredient, and quantity.
  - Make steps an array of strings.
  - Make category an array of strings.
  - Ensure calories, cookTime, and serveTo are numbers only.
  - Do not include any additional fields or explanations.

STRICT RULES:
1. Every single field above is REQUIRED. Never omit recipeName, description, ingredients,imagePrompt, category, cookTime,serveTo or steps, and never return null or empty arrays.
2. Inside "ingredients", you MUST use the exact key name "ingredient" (never use "item" or "name").
3. "calories", "cookTime" (in minutes), and "serveTo" (number of servings) MUST be pure integers, not strings.
`,
};
