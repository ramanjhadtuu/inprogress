package com.backend.demo.controller;

import com.backend.demo.entity.SportEvent;
import com.backend.demo.service.SportEventService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    private final SportEventService eventService;

    
    @GetMapping("/events")
    public List<SportEvent> getAllEvents() {
        return eventService.getAllEvents();
    }

    
   @PutMapping("/events/{eventId}/register")
public SportEvent registerUser(
        @PathVariable Long eventId,
        @RequestParam String name,
        @RequestParam String userId
) {
    return eventService.registerUser(eventId, name, userId);
}
}