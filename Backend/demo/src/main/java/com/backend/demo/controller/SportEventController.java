package com.backend.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.backend.demo.entity.SportEvent;
import com.backend.demo.service.SportEventService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class SportEventController {

    private final SportEventService service;

    @PostMapping
    public SportEvent createEvent(@RequestBody SportEvent event) {
        return service.createEvent(event);
    }

    @GetMapping
    public List<SportEvent> getAllEvents() {
        return service.getAllEvents();
    }

    @PutMapping("/{id}")
    public SportEvent updateEvent(@PathVariable Long id,
                                  @RequestBody SportEvent updatedEvent) {
        return service.updateEvent(id, updatedEvent);
    }

    @DeleteMapping("/{id}")
    public void deleteEvent(@PathVariable Long id) {
        service.deleteEvent(id);
    }

}