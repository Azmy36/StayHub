using StayHub.API.DTOs;

namespace StayHub.API.Interfaces;

public interface IPropertyService
{
    Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync();
    Task<PropertyDetailDto?> GetPropertyByIdAsync(int id);
    Task<PropertyDetailDto> CreatePropertyAsync(string userId, CreatePropertyDto dto);
    Task<PropertyDetailDto?> UpdatePropertyAsync(int id, string userId, UpdatePropertyDto dto, bool isAdmin = false);
    Task<bool> DeletePropertyAsync(int id, string userId, bool isAdmin = false);
}
