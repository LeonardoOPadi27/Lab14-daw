package com.tecsup.lab12.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.tecsup.lab12.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

}
