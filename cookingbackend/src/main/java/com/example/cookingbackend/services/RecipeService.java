package com.example.cookingbackend.services;

import com.example.cookingbackend.DTO.RecipeVideoResponse;
import com.example.cookingbackend.entities.Categories;
import com.example.cookingbackend.entities.Recipes;
import com.example.cookingbackend.entities.User;
import com.example.cookingbackend.respositories.RecipeRepository;
import com.example.cookingbackend.respositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import tools.jackson.databind.JsonNode;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;
@Service
public class RecipeService {
    private final Logger logger = Logger.getLogger(RecipeService.class.getName());
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RecipeRepository recipeRepository;

    @Autowired
    private CloudinaryService cloudinaryService;

    // Post  creating new recipes

    public Recipes createRecipe(int userId, String recipeName, String  description, List <JsonNode> ingredients, List <JsonNode>  steps, Integer calories, Integer cookTime, Integer serveTo, String imagePrompt, String recipeImage, List<JsonNode> categories){
        logger.info("creating Recipes" + userId);
   Optional <User> user = userRepository.findById(userId);

   if (user.isEmpty()) return null;

   Recipes recipes = new Recipes();
   recipes.setUser(user.get());
   recipes.setRecipeName(recipeName);
   recipes.setDescription(description);
   recipes.setIngredients(ingredients);
   recipes.setSteps(steps);
   recipes.setCalories(calories);
   recipes.setCookTime(cookTime);
   recipes.setServeTo(serveTo);
   recipes.setImagePrompt(imagePrompt);
//   recipes.setRecipeImage(recipeImage);
        String storedImage = recipeImage;

        if (recipeImage != null && !recipeImage.isBlank()) {

            storedImage = recipeImage.trim();

            if (storedImage.startsWith("data:image/")) {
                // Upload Base64 image to Cloudinary
                storedImage = cloudinaryService.uploadRecipeImage(storedImage);
            } else if (!storedImage.startsWith("https://")
                    && !storedImage.startsWith("http://")) {
                throw new IllegalArgumentException("Invalid recipe image format");
            }
        }

        recipes.setRecipeImage(storedImage);
   recipes.setCategory(categories);

   return  recipeRepository.save(recipes);
    }

    //Get recipes my category name
    public List <Recipes>  getRecipesByCategoryName(String categoryName){
        logger.info("getting Recipes by CatgoryName " + categoryName);
        return recipeRepository.findAllByCategory(categoryName);
    }



    //get all recipes List

    public  List<Recipes> getAllRecipesList(){
        logger.info("Getting All Recipes()");
        return recipeRepository.findAll();

    }

    public RecipeVideoResponse getRecipeVideoData(Integer recipeId) {

        Recipes recipe = recipeRepository.findById(recipeId)
                .orElseThrow(() -> new RuntimeException("Recipe not found"));

        return new RecipeVideoResponse(
                recipe.getRecipeName(),
                recipe.getDescription(),
                recipe.getIngredients(),
                recipe.getSteps()
        );
    }

    public void saveRecipeVideoUrl(Integer recipeId, String videoUrl) {
        Recipes recipe = recipeRepository.findById(recipeId)
                .orElseThrow(() -> new RuntimeException("Recipe not found"));

        recipe.setVideoUrl(videoUrl);
        recipeRepository.save(recipe);
    }

    public String getRecipeVideoUrl(Integer recipeId) {
        Recipes recipe = recipeRepository.findById(recipeId)
                .orElseThrow(() -> new RuntimeException("Recipe not found"));

        return recipe.getVideoUrl();
    }




    // get to get frist number(7) of recipes by UserID
    public List<Recipes> getRecentRecipesByUserId(int userId, int startPage, int endPage, int size){
        logger.info("Getting the most recent recipes for user: " + userId);
        List<Recipes> combinedResults = new ArrayList<>();

        for (int page = startPage; page <= endPage; page ++){
            Pageable pageable = PageRequest.of(page, size);
            List<Recipes> pageResults = recipeRepository.findAllByUser_IdOrderByIdDesc(
                    userId, pageable
            );
            combinedResults.addAll(pageResults);
        }
        return combinedResults;
    }

    // get all recipes by userID

    public List<Recipes> getRecipesByUserID(int userId){
        logger.info("Getting all recipe by UserId:"+ userId);
        return recipeRepository.findAllByUser_IdOrderByIdDesc(userId);
    }


}
