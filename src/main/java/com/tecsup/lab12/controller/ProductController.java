package com.tecsup.lab12.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.tecsup.lab12.model.Product;
import com.tecsup.lab12.repository.ProductRepository;

@RestController
@RequestMapping("/products")
@CrossOrigin("*")
public class ProductController {

    private final ProductRepository repository;

    public ProductController(ProductRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Product> list() {
        return repository.findAll();
    }

    @PostMapping
    public Product save(@RequestBody Product p) {
        return repository.save(p);
    }
}
