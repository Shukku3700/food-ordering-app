package com.foodordering.controller;

import com.foodordering.model.User;
import com.foodordering.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        try {
            User createdUser = userService.createUser(user);
            return ResponseEntity.ok().body(Map.of(
                "message", "User registered successfully",
                "userId", createdUser.getId()
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of(
                "error", e.getMessage()
            ));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        
        if (userService.authenticateUser(email, password)) {
            return ResponseEntity.ok().body(Map.of(
                "message", "Login successful",
                "email", email
            ));
        } else {
            return ResponseEntity.badRequest().body(Map.of(
                "error", "Invalid credentials"
            ));
        }
    }
}