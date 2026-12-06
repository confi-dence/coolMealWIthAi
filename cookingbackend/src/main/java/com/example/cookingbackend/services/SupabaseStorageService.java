
package com.example.cookingbackend.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import java.net.URI;
import java.util.UUID;

@Service
public class SupabaseStorageService {

    private final String supabaseUrl;
    private final String serviceRoleKey;
    private final String bucket;

    private final RestClient restClient = RestClient.create();

    public SupabaseStorageService(
            @Value("${supabase.url}") String supabaseUrl,
            @Value("${supabase.service-role-key}") String serviceRoleKey,
            @Value("${supabase.storage.bucket}") String bucket
    ) {
        this.supabaseUrl = supabaseUrl;
        this.serviceRoleKey = serviceRoleKey;
        this.bucket = bucket;
    }

    public String uploadVideo(String videoUrl, Integer recipeId) {

        // Download the generated video from Magic Hour
        byte[] videoBytes = restClient.get()
                .uri(URI.create(videoUrl))
                .retrieve()
                .body(byte[].class);

        if (videoBytes == null || videoBytes.length == 0) {
            throw new RuntimeException("Could not download generated video");
        }

        // Generate a unique file name
        String fileName = "recipe-" + recipeId + "-"
                + UUID.randomUUID() + ".mp4";

        // Upload video to Supabase Storage
        restClient.post()
                .uri(supabaseUrl + "/storage/v1/object/"
                        + bucket + "/" + fileName)
                .header("apikey", serviceRoleKey)
                .header(HttpHeaders.AUTHORIZATION,
                        "Bearer " + serviceRoleKey)
                .header("x-upsert", "false")
                .contentType(MediaType.valueOf("video/mp4"))
                .body(videoBytes)
                .retrieve()
                .toBodilessEntity();

        return fileName;
    }
}
