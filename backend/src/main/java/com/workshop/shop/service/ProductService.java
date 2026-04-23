package com.workshop.shop.service;

import com.workshop.shop.model.Product;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final List<Product> products = new ArrayList<>(List.of(
        new Product(1L, "MacBook Pro 16\"", "Apple M3 Pro, 18GB RAM, 512GB SSD. Professional-grade performance for developers.", new BigDecimal("2499.00"), 5, "Laptops", "\uD83D\uDCBB"),
        new Product(2L, "iPhone 15 Pro", "Titanium design, A17 Pro chip, 48MP camera system, USB-C connectivity.", new BigDecimal("1199.00"), 12, "Phones", "\uD83D\uDCF1"),
        new Product(3L, "AirPods Pro 2nd Gen", "Active noise cancellation, Adaptive Audio, 30h battery with case.", new BigDecimal("249.00"), 30, "Audio", "\uD83C\uDFA7"),
        new Product(4L, "iPad Air M2", "11-inch Liquid Retina display, M2 chip, Apple Pencil compatible.", new BigDecimal("749.00"), 8, "Tablets", "\uD83D\uDCDF"),
        new Product(5L, "Apple Watch Series 9", "Advanced health sensors, crash detection, always-on Retina display.", new BigDecimal("399.00"), 15, "Wearables", "\u231A"),
        new Product(6L, "Magic Keyboard", "Wireless, rechargeable, Touch ID, numeric keypad. Connects via USB-C or Bluetooth.", new BigDecimal("129.00"), 20, "Accessories", "\u2328\uFE0F"),
        new Product(7L, "Studio Display", "27-inch 5K Retina display, 12MP Ultra Wide camera, six-speaker sound system.", new BigDecimal("1599.00"), 4, "Displays", "\uD83D\uDDA5\uFE0F"),
        new Product(8L, "MagSafe Charger", "15W fast wireless charging for iPhone 12 and later. 1m braided cable.", new BigDecimal("39.00"), 50, "Accessories", "\uD83D\uDD0B")
    ));

    public List<Product> findAll() {
        return new ArrayList<>(products);
    }

    public Optional<Product> findById(Long id) {
        return products.stream().filter(p -> p.getId().equals(id)).findFirst();
    }

    public Product save(Product product) {
        long maxId = products.stream().mapToLong(Product::getId).max().orElse(0L);
        product.setId(maxId + 1);
        products.add(product);
        return product;
    }
}
