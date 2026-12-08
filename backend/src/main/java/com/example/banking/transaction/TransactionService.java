package com.example.banking.transaction;

import com.example.banking.account.*;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TransactionService {
    private final AccountRepository accounts;
    private final TransactionRepository transactions;

    public TransactionService(AccountRepository accounts, TransactionRepository transactions) {
        this.accounts = accounts; this.transactions = transactions;
    }

    public record TransactionResponse(Long id, String type, BigDecimal amount,
                                       java.time.LocalDateTime createdAt) {}

    public List<TransactionResponse> history(String email) {
        return transactions.findByAccountOwnerEmailOrderByCreatedAtDesc(email).stream()
                .map(t -> new TransactionResponse(t.getId(), t.getType(), t.getAmount(), t.getCreatedAt()))
                .toList();
    }

    @Transactional
    public TransactionResponse deposit(String email, BigDecimal amount) {
        validateAmount(amount);
        BankAccount account = account(email);
        account.setBalance(account.getBalance().add(amount));
        return response(transactions.save(new BankTransaction("DEPOSIT", amount, account)));
    }

    @Transactional
    public TransactionResponse withdraw(String email, BigDecimal amount) {
        validateAmount(amount);
        BankAccount account = account(email);
        if (account.getBalance().compareTo(amount) < 0) {
            throw new IllegalArgumentException("Insufficient account balance");
        }
        account.setBalance(account.getBalance().subtract(amount));
        return response(transactions.save(new BankTransaction("WITHDRAWAL", amount, account)));
    }

    private BankAccount account(String email) {
        return accounts.findByOwnerEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Bank account not found"));
    }
    private void validateAmount(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0 || amount.scale() > 2)
            throw new IllegalArgumentException("Amount must be positive and have at most two decimal places");
    }
    private TransactionResponse response(BankTransaction t) {
        return new TransactionResponse(t.getId(), t.getType(), t.getAmount(), t.getCreatedAt());
    }
}
