package com.project.ecom_proj.repository;

import com.project.ecom_proj.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
}