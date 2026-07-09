package com.coltis.ecommerce.services;

import com.coltis.ecommerce.dto.ProductRequest;
import com.coltis.ecommerce.exceptions.ResourceNotFoundException;
import com.coltis.ecommerce.models.Category;
import com.coltis.ecommerce.models.Product;
import com.coltis.ecommerce.repository.CategoryRepository;
import com.coltis.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public Product create(ProductRequest request) {
        return createProduct(request);
    }

    public List<Product> findAll() {
        return readAllProducts();
    }

    public Product findById(Integer id) {
        return readProduct(id);
    }

    public Product update(Integer id, ProductRequest request) {
        return updateProduct(id, request);
    }

    public void delete(Integer id) {
        deleteProduct(id);
    }

    public Product createProduct(ProductRequest request) {
        Product product = Product.builder()
                .name(request.getName())
                .price(request.getPrice())
                .description(request.getDescription())
                .amount(request.getAmount())
                .imageUrl(request.getImageUrl())
                .category(resolveCategory(request.getCategoryId()))
                .build();

        return productRepository.save(product);
    }

    public Product readProduct(Integer id) {
        return findProductEntity(id);
    }

    public List<Product> readAllProducts() {
        return productRepository.findAll();
    }

    public Product updateProduct(Integer id, ProductRequest request) {
        Product product = findProductEntity(id);

        product.setName(request.getName());
        product.setPrice(request.getPrice());
        product.setDescription(request.getDescription());
        product.setAmount(request.getAmount());
        product.setImageUrl(request.getImageUrl());
        product.setCategory(resolveCategory(request.getCategoryId()));

        return productRepository.save(product);
    }

    private Category resolveCategory(Integer categoryId) {
        if (categoryId == null) {
            return null;
        }
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con id: " + categoryId));
    }

    public void deleteProduct(Integer id) {
        Product product = findProductEntity(id);
        productRepository.delete(product);
    }

    public Product findProductEntity(Integer id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id: " + id));
    }
}
