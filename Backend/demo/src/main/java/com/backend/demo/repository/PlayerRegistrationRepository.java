package com.backend.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.backend.demo.entity.PlayerRegistration;

public interface PlayerRegistrationRepository 
        extends JpaRepository<PlayerRegistration, Long> {
}