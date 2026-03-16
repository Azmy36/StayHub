using System.ComponentModel.DataAnnotations.Schema;

namespace StayHub.API.Models;

public class PropertyAmenity
{
    public int PropertyId { get; set; }
    public int AmenityId { get; set; }

    // Navigation properties
    [ForeignKey("PropertyId")]
    public Property Property { get; set; } = null!;

    [ForeignKey("AmenityId")]
    public Amenity Amenity { get; set; } = null!;
}
