package com.example.banking.account;

import com.example.banking.user.AppUser;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "bank_accounts")
public class BankAccount {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, unique = true)
    private String accountNumber;
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal balance;
    @OneToOne(optional = false)
    private AppUser owner;

    protected BankAccount() {}

    public BankAccount(String accountNumber, BigDecimal balance, AppUser owner) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.owner = owner;
    }

    public Long getId() { return id; }
    public String getAccountNumber() { return accountNumber; }
    public BigDecimal getBalance() { return balance; }
    public AppUser getOwner() { return owner; }
    public void setBalance(BigDecimal balance) { this.balance = balance; }
}
