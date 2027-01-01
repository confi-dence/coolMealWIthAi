package com.example.cookingbackend.services;

import  com.example.cookingbackend.entities.User;
import com.example.cookingbackend.respositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.logging.Logger;

@Service
public class UserService {

    private final Logger logger = Logger.getLogger(UserService.class.getName());
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Optional<User> getUserByEmail(String email){
            return userRepository.findByEmail(email);
    }


//    post
    public  User createUser(User users){

        if (userRepository.findByEmail(users.getEmail()).isPresent()){
            throw  new IllegalArgumentException
                    ("an account with this email already exist");
        }
        User user = new User();
        user.setUserName(users.getUserName());
        user.setEmail(users.getEmail());
        user.setCreated_at(LocalDateTime.now());
        user.setPassword(passwordEncoder.encode(users.getPassword()));

        return  userRepository.save(user);
    }
    public User findOrCreateGoogleUser(
            String email,
            String userName,
            String picture
    ) {
        Optional<User> existingUser = userRepository.findByEmail(email);

        if (existingUser.isPresent()) {
            User user = existingUser.get();

            if (userName != null && !userName.isBlank()) {
                user.setUserName(userName);
            }

            if (picture != null && !picture.isBlank()) {
                user.setPicture(picture);
            }

            return userRepository.save(user);
        }

        User newUser = new User();

        newUser.setEmail(email);
        newUser.setUserName(
                userName != null && !userName.isBlank()
                        ? userName
                        : email.split("@")[0]
        );

        newUser.setPicture(picture);
        newUser.setCreated_at(LocalDateTime.now());
        newUser.setPassword(null);

        return userRepository.save(newUser);
    }
}
