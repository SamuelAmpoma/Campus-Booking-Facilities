package com.booking.demo.controller;

import com.booking.demo.service.BookingService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.time.LocalDate;
import java.time.LocalTime;

@RestController
@RequestMapping("/availability")
@CrossOrigin(origins = "http://localhost:3000")
public class AvailabilityController {

    private final BookingService bookingService;

    public AvailabilityController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public ResponseEntity<?> check(
            @RequestParam Long facilityId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime end
    ) {
        boolean ok = bookingService.isAvailable(facilityId, date, start, end);
        return ResponseEntity.ok().body(new AvailabilityResponse(ok));
    }

    static class AvailabilityResponse {
        public boolean available;
        public AvailabilityResponse(boolean a) { this.available = a; }
    }
}
