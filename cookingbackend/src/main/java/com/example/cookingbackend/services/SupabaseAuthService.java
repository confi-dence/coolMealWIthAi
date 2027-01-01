package com.example.cookingbackend.services;

import com.example.cookingbackend.DTO.AuthRequestDTO;
import com.example.cookingbackend.DTO.AuthResponseDTO;
import com.example.cookingbackend.entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
public class SupabaseAuthService {


    private final RestClient restClient;

    public SupabaseAuthService(
            @Value("${supabase.url}") String supabaseUrl,
            @Value("${supabase.anon.key}") String anonKey) {
        this.restClient = RestClient.builder()
                .baseUrl(supabaseUrl + "/auth/v1")
                .defaultHeader("apikey", anonKey)
                .defaultHeader("Content-Type", MediaType.APPLICATION_JSON_VALUE)
                .build();
    }

    public AuthResponseDTO signUp(User request){
        Map<String, Object> payload = Map.of(
                "email", request.getEmail(),
                "password", request.getPassword());

        return  restClient.post()
                .uri("/signup")
                .body(payload)
                .retrieve()
                .body(AuthResponseDTO.class);
    }

    //  Log In an existing user
    public AuthResponseDTO signIn(AuthRequestDTO request) {
        return restClient.post()
                .uri("/token?grant_type=password")
                .body(request)
                .retrieve()
                .body(AuthResponseDTO.class);
    }

    // Log Out a user
    public void signOut(String userAccessToken) {
        restClient.post()
                .uri("/logout")
                .header("Authorization", "Bearer " + userAccessToken)
                .retrieve()
                .toBodilessEntity();
    }


}
