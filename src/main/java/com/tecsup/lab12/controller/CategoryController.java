package com.tecsup.lab12.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.tecsup.lab12.model.Category;
import com.tecsup.lab12.repository.CategoryRepository;

@RestController
@RequestMapping("/categories")
@CrossOrigin("*")
public class CategoryController {

    private final CategoryRepository repository;

    public CategoryController(CategoryRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Category> list() {
        return repository.findAll();
    }

    @PostMapping
    public Category save(@RequestBody Category c) {
        return repository.save(c);
    }
}
