package com.coltis.ecommerce.config;

import com.coltis.ecommerce.models.Category;
import com.coltis.ecommerce.models.Product;
import com.coltis.ecommerce.repository.CategoryRepository;
import com.coltis.ecommerce.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public void run(String... args) throws Exception {
        Category computadoras = findOrCreateCategory("Computadoras", "Laptops, PCs de escritorio y servidores");
        Category refrigeracion = findOrCreateCategory("Refrigeración", "Sistemas de refrigeración por aire y líquida");
        Category hardware = findOrCreateCategory("Hardware", "Componentes y periféricos para computadoras");

        saveOrUpdateProduct(Product.builder()
                .name("Computadora Gaming ASUS ROG Strix")
                .price(new BigDecimal("1249.99"))
                .description("PC armada con procesador Intel i7 y tarjeta NVIDIA RTX 4070")
                .amount(10)
                .imageUrl("https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=500")
                .category(computadoras)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Radiador Líquido NZXT Kraken X63")
                .price(new BigDecimal("159.99"))
                .description("Refrigeración líquida AIO de 280mm con iluminación RGB y control inteligente")
                .amount(15)
                .imageUrl("https://images.unsplash.com/photo-1599486159810-d3bd64df9b58?w=500")
                .category(refrigeracion)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Procesador AMD Ryzen 5 5600X")
                .price(new BigDecimal("199.99"))
                .description("Procesador de 6 núcleos y 12 hilos, ideal para gaming y multitarea")
                .amount(20)
                .imageUrl("https://i.pinimg.com/originals/61/7e/bd/617ebdd4218091ba86faa2924b412c2c.jpg")
                .category(hardware)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Tarjeta Gráfica NVIDIA RTX 4060 Ti")
                .price(new BigDecimal("399.99"))
                .description("Tarjeta de video de última generación con DLSS 3 y Ray Tracing")
                .amount(5)
                .imageUrl("https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500")
                .category(hardware)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Memoria RAM DDR4 16GB Corsair Vengeance")
                .price(new BigDecimal("59.99"))
                .description("Módulo de memoria RAM de alta velocidad a 3200MHz")
                .amount(25)
                .imageUrl("https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500")
                .category(hardware)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Monitor LG UltraGear 27\" QHD")
                .price(new BigDecimal("329.99"))
                .description("Monitor gaming 27 pulgadas con resolución QHD y 144Hz")
                .amount(12)
                .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500")
                .category(computadoras)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Teclado Mecánico Razer BlackWidow")
                .price(new BigDecimal("129.99"))
                .description("Teclado mecánico RGB con switches táctiles para gaming")
                .amount(18)
                .imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500")
                .category(hardware)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("SSD NVMe Samsung 970 EVO Plus 1TB")
                .price(new BigDecimal("129.99"))
                .description("Unidad de estado sólido NVMe con altas velocidades de lectura y escritura")
                .amount(20)
                .imageUrl("https://images.unsplash.com/photo-1580894908361-7ea835a03c44?w=500")
                .category(hardware)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Fuente Corsair RM850x 850W")
                .price(new BigDecimal("139.99"))
                .description("Fuente de poder modular con certificación 80 PLUS Gold")
                .amount(10)
                .imageUrl("https://images.unsplash.com/photo-1606813902624-a3c4799f0d1d?w=500")
                .category(hardware)
                .build());

        saveOrUpdateProduct(Product.builder()
                .name("Auriculares HyperX Cloud II")
                .price(new BigDecimal("99.99"))
                .description("Auriculares para gaming con sonido envolvente y micrófono desmontable")
                .amount(15)
                .imageUrl("https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=500")
                .category(hardware)
                .build());
    }

    private Category findOrCreateCategory(String name, String description) {
        Optional<Category> existing = categoryRepository.findByName(name);
        if (existing.isPresent()) {
            return existing.get();
        }
        return categoryRepository.save(Category.builder()
                .name(name)
                .description(description)
                .build());
    }

    private void saveOrUpdateProduct(Product product) {
        Optional<Product> existing = productRepository.findByName(product.getName());
        if (existing.isPresent()) {
            Product current = existing.get();
            current.setPrice(product.getPrice());
            current.setDescription(product.getDescription());
            current.setAmount(product.getAmount());
            current.setImageUrl(product.getImageUrl());
            current.setCategory(product.getCategory());
            productRepository.save(current);
            return;
        }
        productRepository.save(product);
    }
}
