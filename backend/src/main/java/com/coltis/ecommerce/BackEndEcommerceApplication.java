package com.coltis.ecommerce;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = {"com.coltis.ecommerce", "com.ecomerce.ecomerce"})
public class BackEndEcommerceApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackEndEcommerceApplication.class, args);
    }
}
