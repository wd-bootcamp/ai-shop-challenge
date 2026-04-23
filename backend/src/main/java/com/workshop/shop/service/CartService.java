package com.workshop.shop.service;

import com.workshop.shop.model.Cart;
import com.workshop.shop.model.CartItem;
import com.workshop.shop.model.Product;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CartService {

    // Single global cart for demo simplicity (no sessions needed)
    private final Cart cart = new Cart();

    public Cart getCart() {
        return cart;
    }

    public Cart addItem(Product product, int quantity) {
        Optional<CartItem> existing = cart.getItems().stream()
            .filter(item -> item.getProduct().getId().equals(product.getId()))
            .findFirst();

        if (existing.isPresent()) {
            existing.get().setQuantity(existing.get().getQuantity() + quantity);
        } else {
            cart.getItems().add(new CartItem(product, quantity));
        }
        return cart;
    }

    public Cart removeItem(Long productId) {
        cart.getItems().removeIf(item -> item.getProduct().getId().equals(productId));
        return cart;
    }

    public void clear() {
        cart.getItems().clear();
    }
}
