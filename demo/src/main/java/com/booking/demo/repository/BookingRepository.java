package com.booking.demo.repository;

import com.booking.demo.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    @Query("select b from Booking b where b.facility.id = :facilityId and b.date = :date and ((b.startTime < :end and b.endTime > :start)) and b.status = 'CONFIRMED'")
    List<Booking> findConflicting(@Param("facilityId") Long facilityId, @Param("date") LocalDate date, @Param("start") LocalTime start, @Param("end") LocalTime end);

    List<Booking> findByFacilityId(Long facilityId);
}
