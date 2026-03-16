using StayHub.API.DTOs;

namespace StayHub.API.Interfaces;

public interface IHostProfileService
{
    Task<HostProfileDto?> GetMyProfileAsync(string userId);
    Task<HostProfileDto> CreateProfileAsync(string userId, CreateHostProfileDto dto);
    Task<HostProfileDto?> UpdateProfileAsync(string userId, UpdateHostProfileDto dto);
}
