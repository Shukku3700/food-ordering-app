package com.foodordering.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "*")
public class HomeController {
    
    @GetMapping("/")
    public String home() {
        return "Welcome to Food Ordering App!";
    }

    @GetMapping("/health")
    public String health() {
        return "Server is running!";
    }
}