package com.example.banking.transaction;

import com.example.banking.account.BankAccount;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "bank_transactions")
public class BankTransaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String type;
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal amount;
    @Column(nullable = false)
    private LocalDateTime createdAt;
    @ManyToOne(optional = false)
    private BankAccount account;

    protected BankTransaction() {}

    public BankTransaction(String type, BigDecimal amount, BankAccount account) {
        this.type = type;
        this.amount = amount;
        this.account = account;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getType() { return type; }
    public BigDecimal getAmount() { return amount; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
