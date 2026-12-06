package com.example.cookingbackend.entities;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import tools.jackson.databind.JsonNode;

import java.util.List;

@Entity
@Table(name = "recipes")
public class Recipes {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "recipe_id")
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "recipe_name", columnDefinition = "TEXT")
    private String recipeName;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;


    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "ingredients", columnDefinition = "jsonb")
    private List<JsonNode> ingredients;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "steps", columnDefinition = "jsonb")
    private List<JsonNode> steps;

    @Column(name = "calories")
    private Integer calories;

    @Column(name = "cook_time")
    private Integer cookTime;

    @Column(name = "serve_to")
    private Integer serveTo;

    @Column(name = "image_prompt", columnDefinition = "TEXT")
    private String imagePrompt;


    @Column(name = "recipeimage", columnDefinition = "TEXT")
    private String recipeImage;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "category",columnDefinition = "jsonb")
    private List <JsonNode> category;

    @Column(name = "video_url", columnDefinition = "TEXT")
    private String videoUrl;

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getRecipeName() {
        return recipeName;
    }

    public void setRecipeName(String recipeName) {
        this.recipeName = recipeName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<JsonNode> getIngredients() { return ingredients; }
    public void setIngredients(List<JsonNode> ingredients) { this.ingredients = ingredients; }

    public List<JsonNode> getSteps() { return steps; }
    public void setSteps(List<JsonNode> steps) { this.steps = steps; }

    // (Ke
    public Integer getCalories() {
        return calories;
    }

    public void setCalories(Integer calories) {
        this.calories = calories;
    }

    public Integer getCookTime() {
        return cookTime;
    }

    public void setCookTime(Integer cookTime) {
        this.cookTime = cookTime;
    }

    public Integer getServeTo() {
        return serveTo;
    }

    public void setServeTo(Integer serveTo) {
        this.serveTo = serveTo;
    }

    public String getImagePrompt() {
        return imagePrompt;
    }

    public void setImagePrompt(String imagePrompt) {
        this.imagePrompt = imagePrompt;
    }

    public String getRecipeImage() {
        return recipeImage;
    }

    public void setRecipeImage(String recipeImage) {
        this.recipeImage = recipeImage;
    }

    public List<JsonNode> getCategory() {
        return category;
    }

    public void setCategory(List<JsonNode> category) {
        this.category = category;
    }
}
