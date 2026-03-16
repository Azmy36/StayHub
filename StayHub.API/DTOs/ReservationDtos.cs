using System.ComponentModel.DataAnnotations;
using StayHub.API.Enums;

namespace StayHub.API.DTOs;

// --- Reservation DTOs ---

public class CreateReservationDto
{
    [Required]
    public int PropertyId { get; set; }

    [Required]
    public DateTime CheckInDate { get; set; }

    [Required]
    public DateTime CheckOutDate { get; set; }
}

public class UpdateReservationStatusDto
{
    [Required]
    public ReservationStatus Status { get; set; }
}

public class ReservationDto
{
    public int Id { get; set; }
    public int PropertyId { get; set; }
    public string PropertyTitle { get; set; } = string.Empty;
    public string PropertyCity { get; set; } = string.Empty;
    public string GuestId { get; set; } = string.Empty;
    public string GuestName { get; set; } = string.Empty;
    public DateTime CheckInDate { get; set; }
    public DateTime CheckOutDate { get; set; }
    public decimal TotalPrice { get; set; }
    public ReservationStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
}
