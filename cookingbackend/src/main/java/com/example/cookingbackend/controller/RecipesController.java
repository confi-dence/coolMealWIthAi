package com.example.cookingbackend.controller;


import com.example.cookingbackend.DTO.RecipeVideoResponse;
import com.example.cookingbackend.entities.Categories;
import com.example.cookingbackend.entities.Recipes;
import com.example.cookingbackend.entities.User;
//import com.example.cookingbackend.services.AgnesVideoService;
import com.example.cookingbackend.services.MagicHourVideoService;
import com.example.cookingbackend.services.RecipeService;
import com.example.cookingbackend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.logging.Logger;

@RestController
@RequestMapping("/api/v1/recipes")
@CrossOrigin(origins = "*")
public class RecipesController {
    private final Logger logger = Logger.getLogger(RecipesController.class.getName());
    @Autowired
    private RecipeService recipeService;

    @Autowired
    private UserService userService;
//
//    @Autowired
//    private AgnesVideoService agnesVideoService;

    @Autowired
    private MagicHourVideoService magicHourVideoService;

    //post

    @PostMapping
    public ResponseEntity<Recipes> createRecipes(@RequestBody Recipes recipes, @AuthenticationPrincipal Jwt jwt){
        logger.info("Create Transaction Category for: " + recipes.getRecipeName());
        String email = jwt.getClaimAsString("email");
        Optional<User> userOpt = userService.getUserByEmail(email);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        User user = userOpt.get();
    Recipes savedRecipe= recipeService.createRecipe(

                user.getId(),
            recipes.getRecipeName(),
        recipes.getDescription(),
        recipes.getIngredients(),
        recipes.getSteps(),
        recipes.getCalories(),
        recipes.getCookTime(),
        recipes.getServeTo(),
        recipes.getImagePrompt(),
        recipes.getRecipeImage(),
            recipes.getCategory()
        );

        return ResponseEntity.ok(savedRecipe);
    }

    //GET request

    @GetMapping("/{categoryName}")

    public ResponseEntity<List<Recipes>> getRecipesByCategoryId(@PathVariable String categoryName){
        logger.info("getting all transactin categores with id:"+ categoryName);
        List<Recipes> transactionCategoryOptional = recipeService.getRecipesByCategoryName(categoryName);

        return  ResponseEntity.status(HttpStatus.OK).body(transactionCategoryOptional);
    }

    @GetMapping("/getRecipes")
    public ResponseEntity<List<Recipes>> getAllCategories(){
        logger.info("getting all recipes ");
        List<Recipes> categories = recipeService.getAllRecipesList();
        return  ResponseEntity.status(HttpStatus.OK).body(categories);
    }


    @GetMapping("/recent/user")
    public ResponseEntity<List<Recipes>> getRecentRecipesByUserId(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam int startPage,
            @RequestParam int endPage,
            @RequestParam int size
    ){

        String email = jwt.getClaimAsString("email");


        Optional<User> userOpt = userService.getUserByEmail(email);


        Integer userId = userOpt.get().getId();
        logger.info("Getting Recipes for userId: " + userId + ", Page: (" + startPage + "," + startPage + ")");
        List<Recipes> recentTransactionList = recipeService.getRecentRecipesByUserId(
                userId,
                startPage,
                endPage,
                size
        );

        return ResponseEntity.status(HttpStatus.OK).body(recentTransactionList);
    }

    //get


    @GetMapping("/allrecipes/userId")

    public ResponseEntity <List<Recipes>> getAllRecipesByUserId(@AuthenticationPrincipal Jwt jwt){

        String email = jwt.getClaimAsString("email");
        Optional<User> userOpt = userService.getUserByEmail(email);
        Integer userId = userOpt.get().getId();

        logger.info("getting all Recipes By userId: "+ userId);
        List<Recipes> recipes = recipeService.getRecipesByUserID(userId);

        return  ResponseEntity.status(HttpStatus.OK).body(recipes);
    }



//    @PostMapping("/{recipeId}/video")
//    public ResponseEntity<Map> generateRecipeVideo(
//            @PathVariable Integer recipeId) {
//
//        Map response = agnesVideoService.generateRecipeVideo(recipeId);
//
//        return ResponseEntity
//                .status(HttpStatus.ACCEPTED)
//                .body(response);
//    }

//    @GetMapping("/video-status/{videoId}")
//    public ResponseEntity<Map> checkVideoStatus(
//            @PathVariable String videoId) {
//
//        Map response = agnesVideoService.checkVideoStatus(videoId);
//
//        return ResponseEntity.ok(response);
//    }

    //

    @PostMapping("/{recipeId}/video")
    public ResponseEntity<?> generateRecipeVideo(
            @PathVariable Integer recipeId) {

        Map response = magicHourVideoService.generateRecipeVideo(recipeId);

        return ResponseEntity.accepted().body(response);
    }

    @GetMapping("/video-status/{recipeId}/{videoId}")
    public ResponseEntity<?> checkVideoStatus(
            @PathVariable Integer recipeId,
            @PathVariable String videoId) {

        Map response = magicHourVideoService.checkVideoStatus(
                videoId, recipeId
        );

        return ResponseEntity.ok(response);
    }
}
