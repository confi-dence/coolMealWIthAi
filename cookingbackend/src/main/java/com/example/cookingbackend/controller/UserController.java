package com.example.cookingbackend.controller;
import com.example.cookingbackend.entities.User;
import com.example.cookingbackend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.logging.Logger;

@RestController
@RequestMapping("/api/v1/user")
@CrossOrigin(origins = "*")
public class UserController {
    private static final Logger logger = Logger.getLogger(UserController.class.getName());

    @Autowired
    private UserService userServices;

    @GetMapping
    public ResponseEntity<User> getUserByEmail(@RequestParam String email){
        System.out.println(">>> HANDLER REACHED, useremail = " + email);
        logger.info("Getting user by email: "+ email);
        Optional<User> userOptional = userServices.getUserByEmail(email);
        if (userOptional.isEmpty())
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        else
            return ResponseEntity.status(HttpStatus.OK).body(userOptional.get());
    }
//

    @PostMapping("/login")
    public ResponseEntity<User> loginUser( @AuthenticationPrincipal Jwt jwt){
        String email = jwt.getClaimAsString("email");

        Optional<User> user = userServices.getUserByEmail(email);
        if (user.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @PostMapping
    public ResponseEntity<?> signUpUser(@RequestBody User user, @AuthenticationPrincipal Jwt jwt){
        logger.info("creating new USer " + user.getUserName());

        // Get authenticated email from Supabase JWT
        String authenticatedEmail =
                jwt.getClaimAsString("email");
        if (authenticatedEmail == null ||
                !authenticatedEmail.equalsIgnoreCase(
                        user.getEmail().trim())) {

            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body("Email does not match authenticated account.");
        }

        try {

            User newUser = userServices.createUser(
                    user.getUserName(),
                    user.getEmail(),
                    user.getPicture()

            );

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(newUser);

        } catch (IllegalStateException e) {

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(e.getMessage());
        }
    }
}
