package com.coltis.ecommerce.services;

import com.coltis.ecommerce.dto.ProductRequest;
import com.coltis.ecommerce.models.Product;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class ProductServiceTest {

    @Autowired
    private ProductService productService;

    @Test
    void createProductShouldPersistAmountAndImageUrl() {
        ProductRequest request = new ProductRequest(
                "Mouse",
                "Gaming mouse",
                new BigDecimal("49.99"),
                10,
                "https://example.com/mouse.png"
        );

        Product created = productService.create(request);

        assertThat(created.getProductId()).isNotNull();
        assertThat(created.getAmount()).isEqualTo(10);
        assertThat(created.getImageUrl()).isEqualTo("https://example.com/mouse.png");
    }
}
