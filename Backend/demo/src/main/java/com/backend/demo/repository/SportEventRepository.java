package com.backend.demo.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.demo.entity.SportEvent;
@Repository
public interface SportEventRepository 
        extends JpaRepository<SportEvent, Long> {
}