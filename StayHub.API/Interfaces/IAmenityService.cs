using StayHub.API.DTOs;

namespace StayHub.API.Interfaces;

public interface IAmenityService
{
    Task<IEnumerable<AmenityDto>> GetAllAmenitiesAsync();
    Task<AmenityDto> CreateAmenityAsync(CreateAmenityDto dto);
    Task<bool> DeleteAmenityAsync(int id);
}
