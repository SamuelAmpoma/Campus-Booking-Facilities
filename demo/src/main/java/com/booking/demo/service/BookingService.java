package com.booking.demo.service;

import com.booking.demo.model.AppUser;
import com.booking.demo.model.Booking;
import com.booking.demo.model.Facility;
import com.booking.demo.repository.BookingRepository;
import com.booking.demo.repository.FacilityRepository;
import com.booking.demo.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FacilityRepository facilityRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository, FacilityRepository facilityRepository, UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.facilityRepository = facilityRepository;
        this.userRepository = userRepository;
    }

    public List<Booking> listAll() { return bookingRepository.findAll(); }

    public Optional<Booking> findById(Long id) { return bookingRepository.findById(id); }

    public Booking createBooking(Booking booking) {
        // validate facility and user exist
        Facility facility = facilityRepository.findById(booking.getFacility().getId()).orElseThrow(() -> new IllegalArgumentException("Facility not found"));
        AppUser user = userRepository.findById(booking.getUser().getId()).orElseThrow(() -> new IllegalArgumentException("User not found"));

        // check conflict
        List<Booking> conflicts = bookingRepository.findConflicting(facility.getId(), booking.getDate(), booking.getStartTime(), booking.getEndTime());
        if (!conflicts.isEmpty()) {
            throw new IllegalStateException("Time slot not available");
        }

        booking.setStatus("CONFIRMED");
        booking.setFacility(facility);
        booking.setUser(user);
        return bookingRepository.save(booking);
    }

    public Booking updateBooking(Long id, Booking updated) {
        Booking b = bookingRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        b.setDate(updated.getDate());
        b.setStartTime(updated.getStartTime());
        b.setEndTime(updated.getEndTime());
        b.setStatus(updated.getStatus());
        return bookingRepository.save(b);
    }

    public void cancelBooking(Long id) {
        Booking b = bookingRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        b.setStatus("CANCELLED");
        bookingRepository.save(b);
    }

    public boolean isAvailable(Long facilityId, LocalDate date, LocalTime start, LocalTime end) {
        List<Booking> conflicts = bookingRepository.findConflicting(facilityId, date, start, end);
        return conflicts.isEmpty();
    }
}
