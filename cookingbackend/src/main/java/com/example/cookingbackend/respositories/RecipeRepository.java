package com.example.cookingbackend.respositories;

import com.example.cookingbackend.entities.Recipes;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface RecipeRepository extends JpaRepository<Recipes, Integer> {
    @Query(value = """
    SELECT *
    FROM app.recipes
    WHERE jsonb_exists(category, :categoryName)
    """, nativeQuery = true)
    List<Recipes> findAllByCategory(String categoryName);


    List <Recipes> findAllByUser_IdOrderByIdDesc(int userId, Pageable pageable);
}
// @Query(value = """
//    SELECT *
//    FROM app.recipes
//    WHERE jsonb_exists(category, :categoryName)
//    """, nativeQuery = true)
//List<Recipes> findAllByCategoryName(
//                @Param("categoryName") String categoryName
//        );
