package com.example.cookingbackend.DTO;


import com.fasterxml.jackson.annotation.JsonProperty;

public record AuthResponseDTO(
        @JsonProperty("access_token") String accessToken,
        @JsonProperty("refresh_token") String refreshToken,
        @JsonProperty("token_type") String tokenType,
        @JsonProperty("expires_in") int expiresIn,
        UserDTO user
) {
    public record UserDTO(
            String id,
            String email,
String name
//            String password
    ) {}
}