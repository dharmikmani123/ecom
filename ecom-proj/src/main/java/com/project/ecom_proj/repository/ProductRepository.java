package com.project.ecom_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.ecom_proj.model.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {
}