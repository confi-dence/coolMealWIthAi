package com.example.cookingbackend.respositories;

import com.example.cookingbackend.entities.Categories;
import com.example.cookingbackend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CategoriesRepository extends JpaRepository<Categories,Integer> {
}
