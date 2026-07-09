package com.coltis.ecommerce.mappers;

import com.coltis.ecommerce.dto.ReceiptItemResponse;
import com.coltis.ecommerce.dto.ReceiptResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

import java.util.List;

public class ReceiptMapper {

    public static ObjectNode toObjectNode(ReceiptResponse r, ObjectMapper objectMapper) {
        ObjectNode out = objectMapper.createObjectNode();
        out.put("receiptNumber", r.getReceiptId());
        out.put("userId", r.getUserId());
        out.put("userEmail", r.getUserEmail());
        out.putPOJO("total", r.getTotal());
        out.put("amountOfItems", r.getAmountOfItems());
        out.putPOJO("dateTime", r.getCreatedAt());

        ArrayNode itemsNode = objectMapper.createArrayNode();
        if (r.getItems() != null) {
            for (ReceiptItemResponse it : r.getItems()) {
                ObjectNode itemNode = objectMapper.createObjectNode();
                itemNode.put("itemId", it.getProductId());
                itemNode.put("productName", it.getProductName());
                itemNode.put("quantity", it.getQuantity());
                itemNode.putPOJO("unitPrice", it.getUnitPrice());
                itemNode.putPOJO("subtotal", it.getSubtotal());
                itemsNode.add(itemNode);
            }
        }
        out.set("items", itemsNode);
        return out;
    }

    public static ArrayNode toArrayNode(List<ReceiptResponse> receipts, ObjectMapper objectMapper) {
        ArrayNode arr = objectMapper.createArrayNode();
        if (receipts == null) return arr;
        for (ReceiptResponse r : receipts) arr.add(toObjectNode(r, objectMapper));
        return arr;
    }
}
