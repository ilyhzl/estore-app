package com.estore.backend.reviews.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "reviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Review {

    @Id
    private String id;

    private Long productId;
    private String username;
    private int rating;
    private String comment;
    private LocalDateTime date = LocalDateTime.now();
}