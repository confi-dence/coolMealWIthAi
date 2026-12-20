package com.example.cookingbackend.controller;

import com.example.cookingbackend.entities.Categories;
import com.example.cookingbackend.respositories.CategoriesRepository;
import com.example.cookingbackend.services.CategoriesService;
import com.example.cookingbackend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;

@RestController
@RequestMapping("/api/v1/categories")
@CrossOrigin(origins = "*")
public class CategoriesController {

    private static final Logger logger = Logger.getLogger(CategoriesController.class.getName());

    @Autowired
    private CategoriesService categoriesService;


    @GetMapping
    public ResponseEntity<List<Categories>> getAllCategories(){
        logger.info("getting all categories ");
        List<Categories> categories = categoriesService.getAllUserCategoriees();
        return  ResponseEntity.status(HttpStatus.OK).body(categories);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Categories> getCategoriesById(@PathVariable int id){
        logger.info("getting all categores with id: "+ id);
        Optional<Categories> categoriesOptional = categoriesService.gettingCategoriesById(id);

        if (categoriesOptional.isEmpty())
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        else
            return  ResponseEntity.status(HttpStatus.OK).body(categoriesOptional.get());

    }

}
