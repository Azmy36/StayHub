using System.ComponentModel.DataAnnotations;

namespace StayHub.API.DTOs;

// --- Property DTOs ---

public class CreatePropertyDto
{
    [Required]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string? Description { get; set; }

    [Required]
    [MaxLength(100)]
    public string City { get; set; } = string.Empty;

    [Required]
    [MaxLength(300)]
    public string Address { get; set; } = string.Empty;

    [Required]
    [Range(1, 100000)]
    public decimal PricePerNight { get; set; }

    [Required]
    [Range(1, 50)]
    public int MaxGuests { get; set; }

    public List<int>? AmenityIds { get; set; }
}

public class UpdatePropertyDto
{
    [MaxLength(200)]
    public string? Title { get; set; }

    [MaxLength(2000)]
    public string? Description { get; set; }

    [MaxLength(100)]
    public string? City { get; set; }

    [MaxLength(300)]
    public string? Address { get; set; }

    [Range(1, 100000)]
    public decimal? PricePerNight { get; set; }

    [Range(1, 50)]
    public int? MaxGuests { get; set; }

    public bool? IsActive { get; set; }

    public List<int>? AmenityIds { get; set; }
}

public class PropertyDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public decimal PricePerNight { get; set; }
    public int MaxGuests { get; set; }
    public bool IsActive { get; set; }
    public string HostName { get; set; } = string.Empty;
    public List<string> Amenities { get; set; } = new();
}

public class PropertyDetailDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string City { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public decimal PricePerNight { get; set; }
    public int MaxGuests { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
    public string HostName { get; set; } = string.Empty;
    public string? HostBio { get; set; }
    public List<string> Amenities { get; set; } = new();
}
