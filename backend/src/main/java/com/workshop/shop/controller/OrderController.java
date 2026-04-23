package com.workshop.shop.controller;

import com.workshop.shop.model.Order;
import com.workshop.shop.service.CartService;
import com.workshop.shop.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;
    private final CartService cartService;

    public OrderController(OrderService orderService, CartService cartService) {
        this.orderService = orderService;
        this.cartService = cartService;
    }

    @GetMapping
    public List<Order> getOrders() {
        return orderService.findAll();
    }

    @PostMapping
    public ResponseEntity<Order> checkout(@RequestBody Map<String, String> body) {
        var cart = cartService.getCart();
        if (cart.getItems().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        String customerName = body.getOrDefault("customerName", "Guest");
        String customerEmail = body.getOrDefault("customerEmail", "guest@example.com");
        String street = body.getOrDefault("street", "");
        String city = body.getOrDefault("city", "");
        String zip = body.getOrDefault("zip", "");
        String country = body.getOrDefault("country", "");

        Order order = orderService.createOrder(cart.getItems(), customerName, customerEmail, street, city, zip, country);
        cartService.clear();
        return ResponseEntity.ok(order);
    }
}
