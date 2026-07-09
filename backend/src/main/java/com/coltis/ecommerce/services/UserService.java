package com.coltis.ecommerce.services;

import com.coltis.ecommerce.dto.LoginRequest;
import com.coltis.ecommerce.dto.RegisterUserRequest;
import com.coltis.ecommerce.dto.UpdateUserRequest;
import com.coltis.ecommerce.dto.UserResponse;
import com.coltis.ecommerce.exceptions.BadRequestException;
import com.coltis.ecommerce.exceptions.InvalidCredentialsException;
import com.coltis.ecommerce.exceptions.ResourceNotFoundException;
import com.coltis.ecommerce.models.User;
import com.coltis.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserResponse register(RegisterUserRequest request) {
        return registerUser(request);
    }

    public UserResponse login(LoginRequest request) {
        return loginUser(request);
    }

    public List<UserResponse> findAll() {
        return userRepository.findAll().stream().map(this::toResponse).toList();
    }

    public UserResponse findById(Integer id) {
        return readUser(id);
    }

    public UserResponse update(Integer id, UpdateUserRequest request) {
        return updateUser(id, request);
    }

    public void delete(Integer id) {
        deleteUser(id);
    }

    public UserResponse registerUser(RegisterUserRequest request) {
        if (request.getEmail() == null || request.getEmail().isBlank()) {
            throw new BadRequestException("Email is required");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("El correo ya se encuentra registrado");
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .address(request.getAddress())
                .phoneNumber(request.getPhoneNumber())
                .build();

        User savedUser = userRepository.save(user);
        return toResponse(savedUser);
    }

    public UserResponse loginUser(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(InvalidCredentialsException::new);

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException();
        }

        return toResponse(user);
    }

    public UserResponse readUser(Integer id) {
        User user = findUserEntity(id);
        return toResponse(user);
    }

    public UserResponse updateUser(Integer id, UpdateUserRequest request) {
        User user = findUserEntity(id);

        if (request.getFirstName() != null) {
            user.setFirstName(request.getFirstName());
        }
        if (request.getLastName() != null) {
            user.setLastName(request.getLastName());
        }
        if (request.getEmail() != null && !request.getEmail().equals(user.getEmail())) {
            if (userRepository.existsByEmail(request.getEmail())) {
                throw new BadRequestException("El correo ya se encuentra registrado");
            }
            user.setEmail(request.getEmail());
        }
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        if (request.getAddress() != null) {
            user.setAddress(request.getAddress());
        }
        if (request.getPhoneNumber() != null) {
            user.setPhoneNumber(request.getPhoneNumber());
        }

        User updatedUser = userRepository.save(user);
        return toResponse(updatedUser);
    }

    public void deleteUser(Integer id) {
        User user = findUserEntity(id);
        userRepository.delete(user);
    }

    public User findUserEntity(Integer id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + id));
    }

    private UserResponse toResponse(User user) {
        return new UserResponse(
                user.getUserId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getAddress(),
                user.getPhoneNumber()
        );
    }
}
