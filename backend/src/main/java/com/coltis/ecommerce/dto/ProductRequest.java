package com.coltis.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {
    private String name;
    private String description;
    private BigDecimal price;
    private Integer amount;
    private String imageUrl;
    private Integer categoryId;

    // keep binary compatibility with tests expecting a 5-arg constructor
    public ProductRequest(String name, String description, BigDecimal price, int amount, String imageUrl) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.amount = amount;
        this.imageUrl = imageUrl;
    }
}
