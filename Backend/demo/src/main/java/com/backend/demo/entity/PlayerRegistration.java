package com.backend.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "player_registrations")
@Getter
@Setter   // 🔥 VERY IMPORTANT
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlayerRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String playerName;

    private String playerUniqueId;

   @ManyToOne
@JoinColumn(name = "event_id")
@JsonIgnore
private SportEvent event;
}