package com.example.banking.account;

import java.math.BigDecimal;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    private final AccountRepository accounts;
    public AccountController(AccountRepository accounts) { this.accounts = accounts; }

    public record AccountResponse(String accountNumber, BigDecimal balance, String currency) {}

    @GetMapping("/me")
    public AccountResponse myAccount(Authentication authentication) {
        BankAccount account = accounts.findByOwnerEmail(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("Bank account not found"));
        return new AccountResponse(account.getAccountNumber(), account.getBalance(), "INR");
    }
}
