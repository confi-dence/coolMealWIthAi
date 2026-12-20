package com.example.cookingbackend.services;

import com.example.cookingbackend.entities.Categories;
import com.example.cookingbackend.respositories.CategoriesRepository;
import com.example.cookingbackend.respositories.RecipeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;

@Service
public class CategoriesService {
    private final Logger logger = Logger.getLogger(CategoriesService.class.getName());
    @Autowired
    private CategoriesRepository categoriesRepository;

    //Get

    public  List<Categories> getAllUserCategoriees(){
        logger.info("Getting User Categorill()");
        return categoriesRepository.findAll();
    }

    public Optional<Categories> gettingCategoriesById(int id){
        logger.info("Getting transaction category by id: "+ id);
        return categoriesRepository.findById(id);
    }

}
