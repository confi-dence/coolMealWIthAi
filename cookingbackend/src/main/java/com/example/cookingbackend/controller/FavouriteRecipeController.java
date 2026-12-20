package com.example.cookingbackend.controller;

import com.example.cookingbackend.entities.FavouriteRecipe;
import com.example.cookingbackend.entities.Recipes;
import com.example.cookingbackend.entities.User;
import com.example.cookingbackend.services.FavouriteRecipeService;
import com.example.cookingbackend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;

@RestController
@RequestMapping("/api/v1/favourite-recipes")
@CrossOrigin(origins = "*")
public class FavouriteRecipeController {
    private final Logger logger = Logger.getLogger(FavouriteRecipeController.class.getName());

    @Autowired
    private FavouriteRecipeService favouriteRecipeService;
    @Autowired
    private UserService userService;

    //post

    @PostMapping
    public ResponseEntity<FavouriteRecipe> createFavouriteRecipe(@RequestBody FavouriteRecipe favouriteRecipe, @AuthenticationPrincipal Jwt jwt){
        logger.info("creating Favourite Recipes for email: " );

        String email = jwt.getClaimAsString("email");
        Optional<User> userOpt = userService.getUserByEmail(email);

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        User user = userOpt.get();
        FavouriteRecipe newfavouriteRecipe = favouriteRecipeService.createFavouriteRecipe(favouriteRecipe, user);
        if (newfavouriteRecipe == null){
            return  ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.ok(newfavouriteRecipe);
    }

    // delect
    @DeleteMapping("/delete/{id}")

    public ResponseEntity<FavouriteRecipe> deleteFavouriteRecipeById(@PathVariable int id){
        logger.info("delect Favourite Recipe By recipe id: " + id);
        if (!favouriteRecipeService.deleteFavouriteRecipe(id)){
            return  ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        return ResponseEntity.status(HttpStatus.OK).build();

    }

  //get

    @GetMapping("/userId")

    public ResponseEntity<List<FavouriteRecipe>> getFavouriteRecipesByUserId(    @AuthenticationPrincipal Jwt jwt){
        String email = jwt.getClaimAsString("email");

        Optional<User> userOpt = userService.getUserByEmail(email);


        Integer userId = userOpt.get().getId();
        logger.info("Getting favourite Recipes for userId: " + userId );

        List<FavouriteRecipe> favouriteRecipesOptional = favouriteRecipeService.getFavouriteRecipesByUserId(userId);

        return  ResponseEntity.status(HttpStatus.OK).body(favouriteRecipesOptional);
    }
}
