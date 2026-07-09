package com.coltis.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReceiptResponse {
    private Integer receiptId;
    private Integer userId;
    private String userEmail;
    private BigDecimal total;
    private Integer amountOfItems;
    private LocalDateTime createdAt;
    private List<ReceiptItemResponse> items;
}
