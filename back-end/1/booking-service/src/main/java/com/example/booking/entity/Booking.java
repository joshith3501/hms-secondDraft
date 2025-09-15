package com.example.booking.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
//import jakarta.validation.constraints.*;

@Entity
public class Booking {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

//    @NotNull
    private Long hotelId;

//    @NotNull
    private Long roomId;

    // Staff who created/handled this booking (receptionist/manager)
    private Long staffId;

//    @NotBlank
    private String customerName;

//    @Email @NotBlank
    private String customerEmail;

//    @NotBlank
    private String phoneNumber;

//    @NotNull
    private LocalDate checkInDate;

//    @NotNull
    private LocalDate checkOutDate;

//    @NotBlank
    private String status; // PENDING, CONFIRMED, CHECKED_IN, COMPLETED, CANCELLED, NO_SHOW

    @Version
    private Long version;

    private Double cancellationFee = 0.0;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getHotelId() { return hotelId; }
    public void setHotelId(Long hotelId) { this.hotelId = hotelId; }

    public Long getRoomId() { return roomId; }
    public void setRoomId(Long roomId) { this.roomId = roomId; }

    public Long getStaffId() { return staffId; }
    public void setStaffId(Long staffId) { this.staffId = staffId; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    public LocalDate getCheckInDate() { return checkInDate; }
    public void setCheckInDate(LocalDate checkInDate) { this.checkInDate = checkInDate; }

    public LocalDate getCheckOutDate() { return checkOutDate; }
    public void setCheckOutDate(LocalDate checkOutDate) { this.checkOutDate = checkOutDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Long getVersion() { return version; }
    public void setVersion(Long version) { this.version = version; }

    public Double getCancellationFee() { return cancellationFee; }
    public void setCancellationFee(Double cancellationFee) { this.cancellationFee = cancellationFee; }
}
