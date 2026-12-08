package com.example.banking.account;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<BankAccount, Long> {
    Optional<BankAccount> findByOwnerEmail(String email);
}
