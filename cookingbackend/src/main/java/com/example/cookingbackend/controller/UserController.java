package com.example.cookingbackend.controller;
import com.example.cookingbackend.DTO.AuthRequestDTO;
import com.example.cookingbackend.DTO.AuthResponseDTO;
import com.example.cookingbackend.entities.User;
import com.example.cookingbackend.services.SupabaseAuthService;
import com.example.cookingbackend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.logging.Logger;

@RestController
@RequestMapping("/api/v1/user")
@CrossOrigin(origins = "*")
public class UserController {
    private static final Logger logger = Logger.getLogger(UserController.class.getName());

    @Autowired
    private UserService userServices;

    @Autowired
    private SupabaseAuthService authService;

    //Get
    @GetMapping("/{email}")
    public ResponseEntity<User> getUserByEmail(@PathVariable String email){
        System.out.println(">>> HANDLER REACHED, useremail = " + email);
        logger.info("Getting user by email: "+ email);
        Optional<User> userOptional = userServices.getUserByEmail(email);
        if (userOptional.isEmpty())
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        else
            return ResponseEntity.status(HttpStatus.OK).body(userOptional.get());
    }
// Post

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> loginUser( @RequestParam String email,
                                                      @RequestParam String password){
        logger.info("getting account for Staff: " + email);

        AuthRequestDTO request = new AuthRequestDTO(email, password);
        AuthResponseDTO response = authService.signIn(request);
        if (response == null || response.user() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }

        Optional<User> user = userServices.getUserByEmail(email);

        if (user.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<AuthResponseDTO> signUpUser(@RequestBody User request) {
        logger.info("creating new User " + request.getUserName());

        AuthResponseDTO authResponse = authService.signUp(request);
        if (authResponse == null || authResponse.user() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }

        User savedUser = userServices.createUser(request);

        AuthResponseDTO response = new AuthResponseDTO(
                authResponse.accessToken(),
                authResponse.refreshToken(),
                authResponse.tokenType(),
                authResponse.expiresIn(),
                new AuthResponseDTO.UserDTO(
                        authResponse.user().id(),
                        authResponse.user().email(),
                        savedUser.getUserName()
                )
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            authService.signOut(token);
        }
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/google")
    public ResponseEntity<AuthResponseDTO> googleAuth(
            @AuthenticationPrincipal Jwt jwt
    ) {
        String email = jwt.getClaimAsString("email");

        if (email == null || email.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Map<String, Object> metadata =
                jwt.getClaim("user_metadata");

        String userName = null;
        String picture = null;

        if (metadata != null) {
            userName = (String) metadata.get("full_name");

            if (userName == null) {
                userName = (String) metadata.get("name");
            }

            picture = (String) metadata.get("avatar_url");

            if (picture == null) {
                picture = (String) metadata.get("picture");
            }
        }

        User savedUser = userServices.findOrCreateGoogleUser(
                email,
                userName,
                picture
        );

        int expiresIn = jwt.getExpiresAt() != null
                ? (int) Math.max(
                0,
                jwt.getExpiresAt().getEpochSecond()
                - Instant.now().getEpochSecond()
        )
                : 0;

        AuthResponseDTO response = new AuthResponseDTO(
                jwt.getTokenValue(),
                null,
                "Bearer",
                expiresIn,
                new AuthResponseDTO.UserDTO(
                        String.valueOf(savedUser.getId()),
                        savedUser.getEmail(),
                        savedUser.getUserName()
                )
        );

        return ResponseEntity.ok(response);
    }

}
