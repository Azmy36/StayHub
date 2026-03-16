using System.ComponentModel.DataAnnotations;

namespace StayHub.API.DTOs;

// --- HostProfile DTOs ---

public class CreateHostProfileDto
{
    [MaxLength(500)]
    public string? Bio { get; set; }

    [Phone]
    [MaxLength(20)]
    public string? PhoneNumber { get; set; }

    [MaxLength(150)]
    public string? BusinessName { get; set; }
}

public class UpdateHostProfileDto
{
    [MaxLength(500)]
    public string? Bio { get; set; }

    [Phone]
    [MaxLength(20)]
    public string? PhoneNumber { get; set; }

    [MaxLength(150)]
    public string? BusinessName { get; set; }
}

public class HostProfileDto
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public string UserName { get; set; } = string.Empty;
    public string? Bio { get; set; }
    public string? PhoneNumber { get; set; }
    public string? BusinessName { get; set; }
    public DateTime CreatedAt { get; set; }
    public int PropertyCount { get; set; }
}
