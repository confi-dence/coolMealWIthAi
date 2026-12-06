package com.example.cookingbackend.DTO;

import tools.jackson.databind.JsonNode;

import java.util.List;

public record RecipeVideoResponse (
    String recipeName,
    String description,
    List<JsonNode> ingredients,
    List<JsonNode> steps
){}
