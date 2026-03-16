using System.ComponentModel.DataAnnotations;

namespace StayHub.API.DTOs;

// --- Amenity DTOs ---

public class CreateAmenityDto
{
    [Required]
    [MinLength(2)]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
}

public class AmenityDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}
