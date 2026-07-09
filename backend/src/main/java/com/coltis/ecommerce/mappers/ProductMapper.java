package com.coltis.ecommerce.mappers;

import com.coltis.ecommerce.models.Product;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

import java.util.List;

public class ProductMapper {

    public static ArrayNode toArrayNode(List<Product> products, ObjectMapper objectMapper) {
        ArrayNode arr = objectMapper.createArrayNode();
        if (products == null) return arr;
        for (Product p : products) {
            ObjectNode node = objectMapper.createObjectNode();
            node.put("itemId", p.getProductId());
            node.put("name", p.getName());
            node.putPOJO("price", p.getPrice());
            node.put("description", p.getDescription());
            node.putPOJO("amount", p.getAmount());
            node.put("imageUrl", p.getImageUrl());
            if (p.getCategory() != null) node.put("category", p.getCategory().getName());
            arr.add(node);
        }
        return arr;
    }
}
