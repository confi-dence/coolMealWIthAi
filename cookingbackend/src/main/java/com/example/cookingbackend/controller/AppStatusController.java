
package com.example.cookingbackend.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/app-status")
@CrossOrigin(origins = "*")
public class AppStatusController {

    @Value("${app.testing.enabled:true}")
    private boolean testingEnabled;

    @GetMapping
    public Map<String, Object> getAppStatus() {
        return Map.of(
                "testingEnabled", testingEnabled,
                "message", testingEnabled
                        ? "CookMeal AI testing is active."
                        : "CookMeal AI testing has ended."
        );
    }
}
