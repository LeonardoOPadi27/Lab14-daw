package com.tecsup.lab12.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.tecsup.lab12.model.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}
