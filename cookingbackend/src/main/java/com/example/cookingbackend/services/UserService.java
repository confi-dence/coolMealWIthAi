package com.example.cookingbackend.services;

import  com.example.cookingbackend.entities.User;
import com.example.cookingbackend.respositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.logging.Logger;

@Service
public class UserService {

    private final Logger logger = Logger.getLogger(UserService.class.getName());
    @Autowired
    private UserRepository userRepository;

    public Optional<User> getUserByEmail(String email){

        long start = System.nanoTime();

        try {
            return userRepository.findByEmail(email);

        } finally {
            long duration =
                    (System.nanoTime() - start) / 1_000_000;

            logger.info("DATABASE USER LOOKUP TOOK: "
                    + duration + " ms");
        }

    }


//    post
    public  User createUser(String username, String email,String picture){

        if (userRepository.findByEmail(email).isPresent()){
            throw  new IllegalArgumentException
                    ("an account with this email already exist");
        }
        User user = new User();
        user.setUserName(username);
        user.setEmail(email);
        user.setCreated_at(LocalDateTime.now());
        user.setPicture(picture);
        return  userRepository.save(user);
    }

}
