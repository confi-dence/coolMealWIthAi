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
        logger.info("Getting the user by email " + email);
        return userRepository.findByEmail(email);
    }


//    post
    public  User createUser(String username, String email){

        if (userRepository.findByEmail(email).isPresent()){
            throw  new IllegalArgumentException
                    ("an account with this email already exist");
        }
        User user = new User();
        user.setUserName(username);
        user.setEmail(email);
        user.setCreated_at(LocalDateTime.now());
        return  userRepository.save(user);
    }

}
