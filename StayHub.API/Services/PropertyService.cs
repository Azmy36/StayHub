using Microsoft.EntityFrameworkCore;
using StayHub.API.Database;
using StayHub.API.DTOs;
using StayHub.API.Interfaces;
using StayHub.API.Models;

namespace StayHub.API.Services;

public class PropertyService : IPropertyService
{
    private readonly ApplicationDbContext _context;

    public PropertyService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync()
    {
        return await _context.Properties
            .Where(p => p.IsActive)
            .AsNoTracking()
            .Select(p => new PropertyDto
            {
                Id = p.Id,
                Title = p.Title,
                City = p.City,
                PricePerNight = p.PricePerNight,
                MaxGuests = p.MaxGuests,
                IsActive = p.IsActive,
                HostName = p.HostProfile.User.FullName,
                Amenities = p.PropertyAmenities.Select(pa => pa.Amenity.Name).ToList()
            })
            .ToListAsync();
    }

    public async Task<PropertyDetailDto?> GetPropertyByIdAsync(int id)
    {
        return await _context.Properties
            .Where(p => p.Id == id)
            .AsNoTracking()
            .Select(p => new PropertyDetailDto
            {
                Id = p.Id,
                Title = p.Title,
                Description = p.Description,
                City = p.City,
                Address = p.Address,
                PricePerNight = p.PricePerNight,
                MaxGuests = p.MaxGuests,
                IsActive = p.IsActive,
                CreatedAt = p.CreatedAt,
                HostName = p.HostProfile.User.FullName,
                HostBio = p.HostProfile.Bio,
                Amenities = p.PropertyAmenities.Select(pa => pa.Amenity.Name).ToList()
            })
            .FirstOrDefaultAsync();
    }

    public async Task<PropertyDetailDto> CreatePropertyAsync(string userId, CreatePropertyDto dto)
    {
        var hostProfile = await _context.HostProfiles
            .FirstOrDefaultAsync(hp => hp.UserId == userId);

        if (hostProfile == null)
            throw new InvalidOperationException("You must create a host profile before listing a property.");

        var property = new Property
        {
            Title = dto.Title,
            Description = dto.Description,
            City = dto.City,
            Address = dto.Address,
            PricePerNight = dto.PricePerNight,
            MaxGuests = dto.MaxGuests,
            HostProfileId = hostProfile.Id,
            CreatedAt = DateTime.UtcNow
        };

        _context.Properties.Add(property);
        await _context.SaveChangesAsync();

        // Add amenities if provided
        if (dto.AmenityIds != null && dto.AmenityIds.Any())
        {
            var validAmenityIds = await _context.Amenities
                .Where(a => dto.AmenityIds.Contains(a.Id))
                .Select(a => a.Id)
                .ToListAsync();

            foreach (var amenityId in validAmenityIds)
            {
                _context.PropertyAmenities.Add(new PropertyAmenity
                {
                    PropertyId = property.Id,
                    AmenityId = amenityId
                });
            }
            await _context.SaveChangesAsync();
        }

        return (await GetPropertyByIdAsync(property.Id))!;
    }

    public async Task<PropertyDetailDto?> UpdatePropertyAsync(int id, string userId, UpdatePropertyDto dto, bool isAdmin = false)
    {
        var property = await _context.Properties
            .Include(p => p.HostProfile)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (property == null) return null;

        // Only the owning host can update, or Admin can update anything
        if (property.HostProfile.UserId != userId && !isAdmin)
            throw new UnauthorizedAccessException("You can only update your own properties.");

        if (dto.Title != null) property.Title = dto.Title;
        if (dto.Description != null) property.Description = dto.Description;
        if (dto.City != null) property.City = dto.City;
        if (dto.Address != null) property.Address = dto.Address;
        if (dto.PricePerNight.HasValue) property.PricePerNight = dto.PricePerNight.Value;
        if (dto.MaxGuests.HasValue) property.MaxGuests = dto.MaxGuests.Value;
        if (dto.IsActive.HasValue) property.IsActive = dto.IsActive.Value;
        property.UpdatedAt = DateTime.UtcNow;

        // Update amenities if provided
        if (dto.AmenityIds != null)
        {
            var existingAmenities = await _context.PropertyAmenities
                .Where(pa => pa.PropertyId == id)
                .ToListAsync();
            _context.PropertyAmenities.RemoveRange(existingAmenities);

            var validAmenityIds = await _context.Amenities
                .Where(a => dto.AmenityIds.Contains(a.Id))
                .Select(a => a.Id)
                .ToListAsync();

            foreach (var amenityId in validAmenityIds)
            {
                _context.PropertyAmenities.Add(new PropertyAmenity
                {
                    PropertyId = id,
                    AmenityId = amenityId
                });
            }
        }

        await _context.SaveChangesAsync();
        return (await GetPropertyByIdAsync(id))!;
    }

    public async Task<bool> DeletePropertyAsync(int id, string userId, bool isAdmin = false)
    {
        var property = await _context.Properties
            .Include(p => p.HostProfile)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (property == null) return false;

        // Only the owning host can delete, or Admin can delete anything
        if (property.HostProfile.UserId != userId && !isAdmin)
            throw new UnauthorizedAccessException("You can only delete your own properties.");

        _context.Properties.Remove(property);
        await _context.SaveChangesAsync();
        return true;
    }
}
