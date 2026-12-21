package com.example.cookingbackend.configs;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.bind.annotation.RequestMapping;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                // Disable CSRF
                .csrf(csrf -> csrf.disable())

                // Stateless session management
                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(auth ->
                        auth

                                // Allow OPTIONS requests
                                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
//                                .requestMatchers("/api/v1/app-status").permitAll()
                                // Allow public Auth endpoints
                                .requestMatchers("/api/v1/auth/**").permitAll()

                                // Allow public GET requests
                                .requestMatchers(
                                        HttpMethod.GET,
                                        "/api/v1/categories",
                                        "/api/v1/categories/**",
                                        "/api/v1/recipes/**",
                                        "/api/v1/recipes",
                                        "/api/v1/favourite-recipes/**"


                                ).permitAll()

                                // Allow public POST requests
                                .requestMatchers(
                                        HttpMethod.POST,
                                        "/api/v1/recipes",
                                        "/api/v1/favourite-recipes"

                                ).permitAll()

                                .requestMatchers(
                                        HttpMethod.DELETE,
                                        "/api/v1/favourite-recipes",
                                        "/api/v1/favourite-recipes/**"


                                ).permitAll()

                                // Protect everything else
                                .anyRequest().authenticated()
                )

                .oauth2ResourceServer(oauth2 ->
                        oauth2.jwt(Customizer.withDefaults())
                );

        return http.build();
    }
}
