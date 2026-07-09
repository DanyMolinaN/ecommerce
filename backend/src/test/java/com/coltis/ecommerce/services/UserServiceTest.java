package com.coltis.ecommerce.services;

import com.coltis.ecommerce.dto.LoginRequest;
import com.coltis.ecommerce.dto.RegisterUserRequest;
import com.coltis.ecommerce.dto.UserResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class UserServiceTest {

    @Autowired
    private UserService userService;

    @Test
    void registerAndLoginShouldSucceed() {
        UserResponse created = userService.register(new RegisterUserRequest("Ana", "López", "ana@example.com", "secret123", "Calle 123", "987654321"));

        assertThat(created.getUserId()).isNotNull();
        assertThat(created.getEmail()).isEqualTo("ana@example.com");

        UserResponse loggedIn = userService.login(new LoginRequest("ana@example.com", "secret123"));
        assertThat(loggedIn.getEmail()).isEqualTo("ana@example.com");
    }
}
