package com.coltis.ecommerce.controllers;

import com.coltis.ecommerce.dto.CreateReceiptRequest;
import com.coltis.ecommerce.dto.ReceiptItemRequest;
import com.coltis.ecommerce.dto.UpdateUserRequest;
import com.coltis.ecommerce.dto.UserResponse;
import com.coltis.ecommerce.dto.ReceiptResponse;
import com.coltis.ecommerce.dto.ReceiptItemResponse;
import com.coltis.ecommerce.dto.LoginRequest;
import com.coltis.ecommerce.dto.RegisterUserRequest;
import com.coltis.ecommerce.mappers.ProductMapper;
import com.coltis.ecommerce.mappers.ReceiptMapper;
import com.coltis.ecommerce.models.Product;
import com.coltis.ecommerce.services.ProductService;
import com.coltis.ecommerce.services.ReceiptService;
import com.coltis.ecommerce.services.UserService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class CompatibilityController {

    private final UserService userService;
    private final ProductService productService;
    private final ReceiptService receiptService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    // Wrapper for frontend POST /users/login
    @PostMapping("/users/login")
    public UserResponse loginCompat(@Valid @RequestBody LoginRequest request) {
        return userService.loginUser(request);
    }

    // Wrapper for frontend POST /users/register
    @PostMapping("/users/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse registerCompat(@Valid @RequestBody RegisterUserRequest request) {
        return userService.registerUser(request);
    }

    // Wrapper for frontend GET /users/user?id=...
    @GetMapping("/users/user")
    public UserResponse getUserByQuery(@RequestParam("id") Integer id) {
        return userService.readUser(id);
    }

    // Wrapper for frontend PUT /users/update with body containing userId
    @PutMapping("/users/update")
    public UserResponse updateUserByBody(@RequestBody JsonNode body) {
        Integer userId = body.has("userId") && !body.get("userId").isNull() ? body.get("userId").asInt() : null;
        UpdateUserRequest req = objectMapper.convertValue(body, UpdateUserRequest.class);
        if (userId == null) {
            throw new IllegalArgumentException("userId is required in request body");
        }
        return userService.updateUser(userId, req);
    }

    // Wrapper for frontend GET /products/read/all
    @GetMapping("/products/read/all")
    public ArrayNode getAllProductsCompat() {
        List<Product> products = productService.readAllProducts();
        ArrayNode arr = objectMapper.createArrayNode();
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
        return ProductMapper.toArrayNode(products, objectMapper);
    }

    // Wrapper for frontend POST /receipts/create
    @PostMapping("/receipts/create")
    @ResponseStatus(HttpStatus.CREATED)
    public Object createReceiptCompat(@RequestBody JsonNode body) {
        Integer userId = body.has("userId") && !body.get("userId").isNull() ? body.get("userId").asInt() : null;
        List<ReceiptItemRequest> items = new ArrayList<>();

        if (body.has("items") && body.get("items").isArray()) {
            for (JsonNode item : body.get("items")) {
                Integer productId = null;
                Integer quantity = null;
                if (item.has("itemId") && !item.get("itemId").isNull()) {
                    productId = item.get("itemId").asInt();
                } else if (item.has("productId") && !item.get("productId").isNull()) {
                    productId = item.get("productId").asInt();
                }
                if (item.has("amount") && !item.get("amount").isNull()) {
                    quantity = item.get("amount").asInt();
                } else if (item.has("quantity") && !item.get("quantity").isNull()) {
                    quantity = item.get("quantity").asInt();
                }
                if (productId != null && quantity != null) {
                    items.add(new ReceiptItemRequest(productId, quantity));
                }
            }
        }

        CreateReceiptRequest req = new CreateReceiptRequest();
        req.setUserId(userId);
        req.setItems(items);

        // create in-backend receipt response then map field names to frontend expectations
        var receiptResp = receiptService.createReceipt(req);

        ObjectNode out = objectMapper.createObjectNode();
        out.put("receiptNumber", receiptResp.getReceiptId());
        out.put("userId", receiptResp.getUserId());
        out.put("userEmail", receiptResp.getUserEmail());
        out.putPOJO("total", receiptResp.getTotal());
        out.put("amountOfItems", receiptResp.getAmountOfItems());
        out.putPOJO("dateTime", receiptResp.getCreatedAt());

        ArrayNode itemsNode = objectMapper.createArrayNode();
        if (receiptResp.getItems() != null) {
            for (var it : receiptResp.getItems()) {
                ObjectNode itemNode = objectMapper.createObjectNode();
                itemNode.put("itemId", it.getProductId());
                itemNode.put("productName", it.getProductName());
                itemNode.put("name", it.getProductName());
                itemNode.put("quantity", it.getQuantity());
                itemNode.put("amount", it.getQuantity());
                itemNode.putPOJO("unitPrice", it.getUnitPrice());
                itemNode.putPOJO("price", it.getUnitPrice());
                itemNode.putPOJO("subtotal", it.getSubtotal());
                itemsNode.add(itemNode);
            }
        }
        out.set("items", itemsNode);

        return out;
    }

    // Wrapper for frontend GET /receipts/readuser?id=...
    @GetMapping("/receipts/readuser")
    public ArrayNode getReceiptsByUserCompat(@RequestParam("id") Integer userId) {
        List<ReceiptResponse> receipts = receiptService.getReceiptsByUser(userId);
        return ReceiptMapper.toArrayNode(receipts, objectMapper);
    }
}
