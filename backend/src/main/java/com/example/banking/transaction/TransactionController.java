package com.example.banking.transaction;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    private final TransactionService service;
    public TransactionController(TransactionService service) { this.service = service; }

    public record AmountRequest(@DecimalMin(value="0.01") BigDecimal amount) {}

    @GetMapping
    public List<TransactionService.TransactionResponse> history(Authentication auth) {
        return service.history(auth.getName());
    }

    @PostMapping("/deposit")
    public TransactionService.TransactionResponse deposit(Authentication auth,
            @Valid @RequestBody AmountRequest request) {
        return service.deposit(auth.getName(), request.amount());
    }

    @PostMapping("/withdraw")
    public TransactionService.TransactionResponse withdraw(Authentication auth,
            @Valid @RequestBody AmountRequest request) {
        return service.withdraw(auth.getName(), request.amount());
    }
}
