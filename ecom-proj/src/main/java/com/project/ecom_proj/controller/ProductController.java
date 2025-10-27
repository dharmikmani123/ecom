package com.project.ecom_proj.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.ecom_proj.model.Product; // Fixed: use 'Product' with uppercase
import com.project.ecom_proj.service.ProductService;

@RestController
@RequestMapping("/api")
public class ProductController { // Fixed: class name should be ProductController
    @Autowired
    private ProductService productService;

    @GetMapping("/")
    public String greet() {
        return "Hello, welcome to the E-commerce project!";
    }
    
    @GetMapping("/products")
    public List<Product> getAllProducts() { // Fixed: use 'Product' with uppercase
        return productService.getAllProducts();
    }
}