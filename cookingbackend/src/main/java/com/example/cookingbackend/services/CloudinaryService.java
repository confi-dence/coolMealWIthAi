
package com.example.cookingbackend.services;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class CloudinaryService {

    private final Cloudinary cloudinary;

    public CloudinaryService(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }

    public String uploadRecipeImage(String base64Image) {

        try {
            Map<?, ?> uploadResult = cloudinary.uploader().upload(
                    base64Image,
                    ObjectUtils.asMap(
                            "folder", "cookmeal/recipes",
                            "resource_type", "image"
                    )
            );

            return uploadResult.get("secure_url").toString();

        } catch (Exception e) {
            throw new RuntimeException(
                    "Failed to upload recipe image to Cloudinary", e
            );
        }
    }
}
