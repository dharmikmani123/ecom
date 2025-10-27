package com.project.ecom_proj;

import java.math.BigDecimal;
import java.util.Date;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.project.ecom_proj.model.Product;
import com.project.ecom_proj.repository.ProductRepository;

@Configuration
public class DataLoader {

    @Bean
    public CommandLineRunner loadData(ProductRepository productRepository) {
        return args -> {
            productRepository.save(new Product(0, "iPhone 15", "Latest Apple iPhone", "Apple", new BigDecimal("999.99"), "Electronics", new Date(), true, 10, "iphone.jpg"));
            productRepository.save(new Product(0, "Samsung Galaxy S24", "Newest Samsung flagship", "Samsung", new BigDecimal("899.99"), "Electronics", new Date(), true, 15, "samsung.webp"));
            productRepository.save(new Product(0, "Oppo K13", "High-performance Mobile", "Oppo", new BigDecimal("1299.99"), "Computers", new Date(), true, 5, "oppo.jpg"));
            productRepository.save(new Product(0, "Sony WH-1000XM5", "Noise Cancelling Headphones", "Sony", new BigDecimal("349.99"), "Audio", new Date(), true, 20, "sony.webp"));
        };
    }
}