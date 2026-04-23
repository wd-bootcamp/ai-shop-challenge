package com.workshop.shop;

import com.workshop.shop.service.ProductService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class ProductServiceTest {

    @Autowired
    ProductService productService;

    @Test
    void shouldReturnAllProducts() {
        var products = productService.findAll();
        assertThat(products).isNotEmpty();
        assertThat(products).hasSize(8);
    }

    @Test
    void shouldFindProductById() {
        var product = productService.findById(1L);
        assertThat(product).isPresent();
        assertThat(product.get().getName()).contains("MacBook");
    }

    @Test
    void shouldReturnEmptyForUnknownId() {
        var product = productService.findById(999L);
        assertThat(product).isEmpty();
    }
}
