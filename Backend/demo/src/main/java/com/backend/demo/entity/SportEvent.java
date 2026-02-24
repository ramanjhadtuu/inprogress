package com.backend.demo.entity;

import java.time.LocalDateTime;
import java.util.List;   // ✅ Missing import added

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "sport_events")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SportEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sport;

    private Integer playersRequired;

    private LocalDateTime time;

    private Double latitude;

    private Double longitude;

    @OneToMany(mappedBy = "event", cascade = CascadeType.ALL)
    private List<PlayerRegistration> registrations;
}