package com.example.cookingbackend.services;

import com.example.cookingbackend.entities.FavouriteRecipe;
import com.example.cookingbackend.entities.Recipes;
import com.example.cookingbackend.entities.User;
import com.example.cookingbackend.respositories.FavouriteRecipeRespository;
import com.example.cookingbackend.respositories.RecipeRepository;
import com.example.cookingbackend.respositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;
@Service
public class FavouriteRecipeService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RecipeRepository recipeRepository;

    @Autowired
    private FavouriteRecipeRespository favouriteRecipeRespository;

    private final Logger logger = Logger.getLogger(FavouriteRecipeService.class.getName());


    public FavouriteRecipe createFavouriteRecipe(FavouriteRecipe favouriteRecipe){
        logger.info("creating FavouriteRecipe " + favouriteRecipe.getRecipes().getId());
        Optional<Recipes> recipesOptional = Optional.empty();

        if (favouriteRecipe.getRecipes() != null){
            logger.info("recipes by id" + String.valueOf(favouriteRecipe.getRecipes().getId()));
            recipesOptional = recipeRepository.findById(
                    favouriteRecipe.getRecipes().getId()
            );
        }
        //find User
        User user = userRepository.findById(favouriteRecipe.getUser().getId()).get();
        logger.info("finding user id ");

        // create the new transaction obj
        FavouriteRecipe newFavouriteRecipe = new FavouriteRecipe();
        newFavouriteRecipe.setRecipes(
                recipesOptional.isEmpty() ? null : recipesOptional.get()
        );
        newFavouriteRecipe.setUser(user);
        return favouriteRecipeRespository.save(newFavouriteRecipe);


    }

    // delect
    public  boolean deleteFavouriteRecipe(int id){
        logger.info("deleting favourite Recipe with Id: "+ id);

        Optional<FavouriteRecipe> favouriteRecipeOptional = favouriteRecipeRespository.findById(id);
        if (favouriteRecipeOptional.isEmpty()) return false;
        favouriteRecipeRespository.delete(favouriteRecipeOptional.get());
        return true;
    }

    //get recipe by userid

    public List <FavouriteRecipe>  getFavouriteRecipesByUserId(int id){
        logger.info("Getting favourite Recipes for userId: " + id );

        return favouriteRecipeRespository.findAllByUser_IdOrderByIdDesc(id);
    }


}
