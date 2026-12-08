package com.example.banking.auth;

import com.example.banking.account.*;
import com.example.banking.security.JwtService;
import com.example.banking.user.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.Map;
import org.springframework.http.*;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final AccountRepository accounts;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthController(UserRepository users, AccountRepository accounts, PasswordEncoder encoder,
                          AuthenticationManager authenticationManager, JwtService jwtService) {
        this.users = users; this.accounts = accounts; this.encoder = encoder;
        this.authenticationManager = authenticationManager; this.jwtService = jwtService;
    }

    public record RegisterRequest(@NotBlank String fullName, @Email @NotBlank String email,
                                  @Size(min=6) String password) {}
    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}
    public record AuthResponse(String token, String fullName, String email) {}

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        if (users.existsByEmail(request.email().toLowerCase())) {
            throw new IllegalArgumentException("An account with this email already exists");
        }
        AppUser user = users.save(new AppUser(request.email().toLowerCase(),
                encoder.encode(request.password()), request.fullName().trim()));
        accounts.save(new BankAccount("DEMO" + String.format("%08d", user.getId()),
                new BigDecimal("10000.00"), user));
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new AuthResponse(jwtService.generateToken(user.getEmail()), user.getFullName(), user.getEmail()));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email().toLowerCase(), request.password()));
        AppUser user = users.findByEmail(request.email().toLowerCase()).orElseThrow();
        return new AuthResponse(jwtService.generateToken(user.getEmail()), user.getFullName(), user.getEmail());
    }
}
