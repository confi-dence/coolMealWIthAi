package com.example.cookingbackend.respositories;

import com.example.cookingbackend.entities.FavouriteRecipe;
import com.example.cookingbackend.entities.Recipes;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FavouriteRecipeRespository
        extends JpaRepository<FavouriteRecipe, Integer> {

    List<FavouriteRecipe> findAllByUser_IdOrderByIdDesc(int userId);
}