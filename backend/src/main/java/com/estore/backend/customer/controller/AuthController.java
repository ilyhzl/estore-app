package com.estore.backend.customer.controller;

import com.estore.backend.customer.entity.User;
import com.estore.backend.customer.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }


    @PostMapping("/login")
    public Object login(@RequestBody User user) {
        Optional<User> found = userRepository.findByEmailAndPassword(user.getEmail(), user.getPassword());
        if(found.isPresent()) return found.get();
        return "{\"error\": \"incorrect\"}";
    }


    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("{\"error\": \"Cet email est déjà utilisé par un autre compte.\"}");
        }

        if (user.getEmail().contains("@gmal.com")) {
            return ResponseEntity.badRequest().body("{\"error\": \"Email invalide. Vouliez-vous dire @gmail.com ?\"}");
        }

        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(savedUser);
    }
}