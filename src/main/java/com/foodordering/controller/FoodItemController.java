package com.foodordering.controller;

import com.foodordering.model.FoodItem;
import com.foodordering.service.FoodItemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/food")
@CrossOrigin(origins = "*")
public class FoodItemController {

    private final FoodItemService service;

    public FoodItemController(FoodItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<FoodItem> getAllFoodItems() {
        return service.getAllFoodItems();
    }

    @GetMapping("/{id}")
    public FoodItem getFoodItemById(@PathVariable Long id) {
        return service.getFoodItemById(id).orElse(null);
    }

    @PostMapping
    public FoodItem addFoodItem(@RequestBody FoodItem item) {
        return service.createFoodItem(item);
    }

    @PutMapping("/{id}")
    public FoodItem updateFoodItem(@PathVariable Long id, @RequestBody FoodItem item) {
        return service.updateFoodItem(id, item);
    }

    @DeleteMapping("/{id}")
    public void deleteFoodItem(@PathVariable Long id) {
        service.deleteFoodItem(id);
    }
}
