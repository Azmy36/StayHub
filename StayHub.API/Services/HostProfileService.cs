using Microsoft.EntityFrameworkCore;
using StayHub.API.Database;
using StayHub.API.DTOs;
using StayHub.API.Interfaces;
using StayHub.API.Models;

namespace StayHub.API.Services;

public class HostProfileService : IHostProfileService
{
    private readonly ApplicationDbContext _context;

    public HostProfileService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<HostProfileDto?> GetMyProfileAsync(string userId)
    {
        return await _context.HostProfiles
            .Where(hp => hp.UserId == userId)
            .AsNoTracking()
            .Select(hp => new HostProfileDto
            {
                Id = hp.Id,
                UserId = hp.UserId,
                UserName = hp.User.FullName,
                Bio = hp.Bio,
                PhoneNumber = hp.PhoneNumber,
                BusinessName = hp.BusinessName,
                CreatedAt = hp.CreatedAt,
                PropertyCount = hp.Properties.Count
            })
            .FirstOrDefaultAsync();
    }

    public async Task<HostProfileDto> CreateProfileAsync(string userId, CreateHostProfileDto dto)
    {
        var exists = await _context.HostProfiles.AnyAsync(hp => hp.UserId == userId);
        if (exists)
            throw new InvalidOperationException("You already have a host profile.");

        var profile = new HostProfile
        {
            UserId = userId,
            Bio = dto.Bio,
            PhoneNumber = dto.PhoneNumber,
            BusinessName = dto.BusinessName,
            CreatedAt = DateTime.UtcNow
        };

        _context.HostProfiles.Add(profile);
        await _context.SaveChangesAsync();

        return (await GetMyProfileAsync(userId))!;
    }

    public async Task<HostProfileDto?> UpdateProfileAsync(string userId, UpdateHostProfileDto dto)
    {
        var profile = await _context.HostProfiles
            .FirstOrDefaultAsync(hp => hp.UserId == userId);

        if (profile == null) return null;

        if (dto.Bio != null) profile.Bio = dto.Bio;
        if (dto.PhoneNumber != null) profile.PhoneNumber = dto.PhoneNumber;
        if (dto.BusinessName != null) profile.BusinessName = dto.BusinessName;
        profile.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return (await GetMyProfileAsync(userId))!;
    }
}
