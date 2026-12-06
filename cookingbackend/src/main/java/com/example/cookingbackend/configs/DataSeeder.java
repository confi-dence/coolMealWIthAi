package com.example.cookingbackend.configs;

import com.example.cookingbackend.entities.Categories;
import com.example.cookingbackend.respositories.CategoriesRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;
import java.util.List;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedCategories(CategoriesRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                System.out.println("Seeding categories...");

                Categories breakfast = new Categories();
                breakfast.setName("Breakfast");
                breakfast.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534103/images_6_4722d0a80c.jpg");
                breakfast.setCreated_at(LocalDateTime.now());

                Categories cake = new Categories();
                cake.setName("Cake");
                cake.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534829/images_9_9f59fbf1e9.jpg");
                cake.setCreated_at(LocalDateTime.now());

                Categories dessert = new Categories();
                dessert.setName("Dessert");
                dessert.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534829/images_10_bab251960a.jpg");
                dessert.setCreated_at(LocalDateTime.now());

                Categories dinner = new Categories();
                dinner.setName("Dinner");
                dinner.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534829/small_images_8_8458723f76.jpg");
                dinner.setCreated_at(LocalDateTime.now());

                Categories drink = new Categories();
                drink.setName("Drink");
                drink.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534829/small_images_11_5e43373b64.jpg");
                drink.setCreated_at(LocalDateTime.now());

                Categories FastFood = new Categories();
                FastFood.setName("FastFood");
                FastFood.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534829/images_13_665fd9cd9f.jpg");
                FastFood.setCreated_at(LocalDateTime.now());

                Categories lunch = new Categories();
                lunch.setName("Lunch");
                lunch.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534103/images_7_3171395d91.jpg");
                lunch.setCreated_at(LocalDateTime.now());

                Categories salad = new Categories();
                salad.setName("Salad");
                salad.setImage("https://res.cloudinary.com/uz7t4lle/image/upload/v1791534103/images_7_3171395d91.jpg");
                salad.setCreated_at(LocalDateTime.now());

                repository.saveAll(List.of(breakfast, cake, dessert, dinner,drink,FastFood,lunch,salad));
                System.out.println("Categories saved to PostgreSQL!");
            }
        };
    }
}
