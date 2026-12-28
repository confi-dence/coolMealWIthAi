
package com.example.cookingbackend.services;

import com.example.cookingbackend.DTO.RecipeVideoResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class MagicHourVideoService {

    private final RestClient restClient;
    private final RecipeService recipeService;
    private final SupabaseStorageService storageService;
    public MagicHourVideoService(
            @Value("${magichour.api.url}") String baseUrl,
            @Value("${magichour.api.key}") String apiKey,
            RecipeService recipeService,
            SupabaseStorageService storageService
    ) {
        this.recipeService = recipeService;
        this.storageService = storageService;

        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .defaultHeader("Content-Type", "application/json")
                .build();
    }

    public Map generateRecipeVideo(Integer recipeId) {

        // Get recipe from your database
        RecipeVideoResponse recipe =
                recipeService.getRecipeVideoData(recipeId);

        // Build the video prompt
        String prompt = buildPrompt(recipe);

        // Send request to Magic Hour
        return restClient.post()
                .uri("/v1/text-to-video")
                .body(Map.of(
                        "name", recipe.recipeName(),
                        "end_seconds", 30,
                        "style", Map.of(
                                "prompt", prompt
                        ),
                        "aspect_ratio", "16:9",
                        "resolution", "480p",
                        "model", "ltx-2.5",
                        "audio", true
                ))
                .retrieve()
                .body(Map.class);
    }

    public Map checkVideoStatus(String videoId, Integer recipeId) {

        Map response = restClient.get()
                .uri("/v1/video-projects/{id}", videoId)
                .retrieve()
                .body(Map.class);

        String status = (String) response.get("status");

        if ("complete".equals(status)) {

            // Avoid uploading the same video repeatedly
            String existingVideo = recipeService.getRecipeVideoUrl(recipeId);

            if (existingVideo == null || existingVideo.isBlank()) {

                List<Map<String, Object>> downloads =
                        (List<Map<String, Object>>) response.get("downloads");

                String downloadUrl = (String) downloads.get(0).get("url");

                String fileName = storageService.uploadVideo(
                        downloadUrl, recipeId
                );

                recipeService.saveRecipeVideoUrl(recipeId, fileName);

                response.put("storagePath", fileName);
            }
        }

        return response;
    }

    private String buildPrompt(RecipeVideoResponse recipe) {

        return """
                Create a realistic cooking tutorial video.

                Recipe: %s

                Description: %s

                Ingredients: %s

                Cooking instructions: %s

                Show realistic close-up shots of food preparation.
                Show the chef's hands performing the cooking actions.
                Use natural hand movements, realistic food textures,
                warm kitchen lighting and professional food cinematography.

                Make the video visually realistic and focused on the recipe.
                """.formatted(
                recipe.recipeName(),
                recipe.description(),
                recipe.ingredients(),
                recipe.steps()
        );
    }
}
