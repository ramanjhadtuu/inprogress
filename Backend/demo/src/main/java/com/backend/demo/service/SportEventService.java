package com.backend.demo.service;


import org.springframework.stereotype.Service;

import com.backend.demo.entity.PlayerRegistration;
import com.backend.demo.entity.SportEvent;
import com.backend.demo.repository.PlayerRegistrationRepository;
import com.backend.demo.repository.SportEventRepository;

import lombok.RequiredArgsConstructor;
import java.util.List;


@Service
@RequiredArgsConstructor
public class SportEventService {

    private final SportEventRepository repository;
    public SportEvent createEvent(SportEvent event) {
        return repository.save(event);
    }

    public List<SportEvent> getAllEvents() {
        return repository.findAll();
    }

    public SportEvent updateEvent(Long id, SportEvent updatedEvent) {

        SportEvent event = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        event.setSport(updatedEvent.getSport());
        event.setPlayersRequired(updatedEvent.getPlayersRequired());
        event.setTime(updatedEvent.getTime());
        event.setLatitude(updatedEvent.getLatitude());
        event.setLongitude(updatedEvent.getLongitude());

        return repository.save(event);
    }

    public void deleteEvent(Long id) {
        repository.deleteById(id);
    }

    private final SportEventRepository eventRepository;
    private final PlayerRegistrationRepository registrationRepository;

public SportEvent registerUser(Long eventId, String name, String userId) {

    SportEvent event = eventRepository.findById(eventId)
            .orElseThrow(() -> new RuntimeException("Event not found"));

    if (event.getPlayersRequired() <= 0) {
        throw new RuntimeException("Event is full");
    }

    PlayerRegistration registration = new PlayerRegistration();
    registration.setPlayerName(name);          // ✅ correct
    registration.setPlayerUniqueId(userId);   // ✅ correct
    registration.setEvent(event);

    registrationRepository.save(registration);

    event.setPlayersRequired(event.getPlayersRequired() - 1);

    return eventRepository.save(event);
}
}