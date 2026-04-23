package com.workshop.shop.controller;

import com.workshop.shop.model.Cart;
import com.workshop.shop.service.CartService;
import com.workshop.shop.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    private final CartService cartService;
    private final ProductService productService;

    public CartController(CartService cartService, ProductService productService) {
        this.cartService = cartService;
        this.productService = productService;
    }

    @GetMapping
    public Cart getCart() {
        return cartService.getCart();
    }

    @PostMapping("/items")
    public ResponseEntity<Cart> addItem(@RequestBody Map<String, Object> body) {
        Long productId = Long.valueOf(body.get("productId").toString());
        int quantity = body.containsKey("quantity") ? Integer.parseInt(body.get("quantity").toString()) : 1;

        return productService.findById(productId)
            .map(product -> ResponseEntity.ok(cartService.addItem(product, quantity)))
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/items/{productId}")
    public Cart removeItem(@PathVariable Long productId) {
        return cartService.removeItem(productId);
    }

    @DeleteMapping
    public void clearCart() {
        cartService.clear();
    }
}
