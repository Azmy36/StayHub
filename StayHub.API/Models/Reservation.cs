using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using StayHub.API.Enums;

namespace StayHub.API.Models;

public class Reservation
{
    public int Id { get; set; }

    [Required]
    public string GuestId { get; set; } = string.Empty;

    [Required]
    public int PropertyId { get; set; }

    [Required]
    public DateTime CheckInDate { get; set; }

    [Required]
    public DateTime CheckOutDate { get; set; }

    [Required]
    [Column(TypeName = "decimal(10,2)")]
    public decimal TotalPrice { get; set; }

    [Required]
    public ReservationStatus Status { get; set; } = ReservationStatus.Pending;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    [ForeignKey("GuestId")]
    public ApplicationUser Guest { get; set; } = null!;

    [ForeignKey("PropertyId")]
    public Property Property { get; set; } = null!;
}
