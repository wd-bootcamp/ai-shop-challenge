package com.workshop.shop.service;

import com.workshop.shop.model.CartItem;
import com.workshop.shop.model.Order;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class OrderService {

    private final List<Order> orders = new ArrayList<>();
    private final AtomicLong idSequence = new AtomicLong(1);

    public Order createOrder(List<CartItem> items, String customerName, String customerEmail,
                             String street, String city, String zip, String country) {
        BigDecimal total = items.stream()
            .map(CartItem::getSubtotal)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        List<CartItem> snapshot = new ArrayList<>(items);
        Order order = new Order(idSequence.getAndIncrement(), snapshot, total, customerName, customerEmail,
                                street, city, zip, country);
        orders.add(order);
        return order;
    }

    public List<Order> findAll() {
        return new ArrayList<>(orders);
    }
}
