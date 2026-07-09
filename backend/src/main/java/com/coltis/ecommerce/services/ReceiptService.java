package com.coltis.ecommerce.services;

import com.coltis.ecommerce.dto.CreateReceiptRequest;
import com.coltis.ecommerce.dto.ReceiptItemRequest;
import com.coltis.ecommerce.dto.ReceiptItemResponse;
import com.coltis.ecommerce.dto.ReceiptResponse;
import com.coltis.ecommerce.exceptions.BadRequestException;
import com.coltis.ecommerce.exceptions.ResourceNotFoundException;
import com.coltis.ecommerce.models.Product;
import com.coltis.ecommerce.models.Receipt;
import com.coltis.ecommerce.models.ReceiptItem;
import com.coltis.ecommerce.models.User;
import com.coltis.ecommerce.repository.ProductRepository;
import com.coltis.ecommerce.repository.ReceiptRepository;
import com.coltis.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReceiptService {

    private final ReceiptRepository receiptRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public ReceiptResponse create(CreateReceiptRequest request) {
        return createReceipt(request);
    }

    public ReceiptResponse createReceipt(CreateReceiptRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + request.getUserId()));

        Receipt receipt = Receipt.builder()
                .user(user)
                .createdAt(LocalDateTime.now())
                .total(BigDecimal.ZERO)
                .amountOfItems(0)
                .items(new ArrayList<>())
                .build();

        BigDecimal total = BigDecimal.ZERO;
        int amountOfItems = 0;

        for (ReceiptItemRequest itemRequest : request.getItems()) {
            Product product = productRepository.findById(itemRequest.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id: " + itemRequest.getProductId()));

            if (product.getAmount() < itemRequest.getQuantity()) {
                throw new BadRequestException("Stock insuficiente para el producto: " + product.getName());
            }

            BigDecimal unitPrice = product.getPrice();
            BigDecimal subtotal = unitPrice.multiply(BigDecimal.valueOf(itemRequest.getQuantity()));

            ReceiptItem item = ReceiptItem.builder()
                    .receipt(receipt)
                    .product(product)
                    .quantity(itemRequest.getQuantity())
                    .unitPrice(unitPrice)
                    .subtotal(subtotal)
                    .build();

            receipt.getItems().add(item);
            product.setAmount(product.getAmount() - itemRequest.getQuantity());
            productRepository.save(product);

            total = total.add(subtotal);
            amountOfItems += itemRequest.getQuantity();
        }

        receipt.setTotal(total);
        receipt.setAmountOfItems(amountOfItems);

        Receipt savedReceipt = receiptRepository.save(receipt);
        return toResponse(savedReceipt);
    }

    public ReceiptResponse readReceipt(Integer id) {
        Receipt receipt = receiptRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recibo no encontrado con id: " + id));
        return toResponse(receipt);
    }

    public List<ReceiptResponse> getReceiptsByUser(Integer userId) {
        return receiptRepository.findByUser_UserId(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ReceiptResponse> getAllReceipts() {
        return receiptRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public void deleteReceipt(Integer id) {
        Receipt receipt = receiptRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recibo no encontrado con id: " + id));
        receiptRepository.delete(receipt);
    }

    public List<ReceiptResponse> findByUserId(Integer userId) {
        return getReceiptsByUser(userId);
    }

    private ReceiptResponse toResponse(Receipt receipt) {
        List<ReceiptItemResponse> items = receipt.getItems()
                .stream()
                .map(item -> new ReceiptItemResponse(
                        item.getProduct().getProductId(),
                        item.getProduct().getName(),
                        item.getQuantity(),
                        item.getUnitPrice(),
                        item.getSubtotal()
                ))
                .toList();

        return new ReceiptResponse(
                receipt.getReceiptId(),
                receipt.getUser().getUserId(),
                receipt.getUser().getEmail(),
                receipt.getTotal(),
                receipt.getAmountOfItems(),
                receipt.getCreatedAt(),
                items
        );
    }
}
