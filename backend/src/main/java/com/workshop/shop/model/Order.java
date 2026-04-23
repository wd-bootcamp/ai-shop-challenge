package com.workshop.shop.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class Order {
    private Long id;
    private List<CartItem> items;
    private BigDecimal total;
    private LocalDateTime createdAt;
    private String status;
    private String customerName;
    private String customerEmail;
    private String street;
    private String city;
    private String zip;
    private String country;

    public Order() {}

    public Order(Long id, List<CartItem> items, BigDecimal total, String customerName, String customerEmail,
                 String street, String city, String zip, String country) {
        this.id = id;
        this.items = items;
        this.total = total;
        this.createdAt = LocalDateTime.now();
        this.status = "CONFIRMED";
        this.customerName = customerName;
        this.customerEmail = customerEmail;
        this.street = street;
        this.city = city;
        this.zip = zip;
        this.country = country;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public List<CartItem> getItems() { return items; }
    public void setItems(List<CartItem> items) { this.items = items; }
    public BigDecimal getTotal() { return total; }
    public void setTotal(BigDecimal total) { this.total = total; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }
    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getZip() { return zip; }
    public void setZip(String zip) { this.zip = zip; }
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
}
