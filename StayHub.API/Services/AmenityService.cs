using Microsoft.EntityFrameworkCore;
using StayHub.API.Database;
using StayHub.API.DTOs;
using StayHub.API.Interfaces;
using StayHub.API.Models;

namespace StayHub.API.Services;

public class AmenityService : IAmenityService
{
    private readonly ApplicationDbContext _context;

    public AmenityService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<AmenityDto>> GetAllAmenitiesAsync()
    {
        return await _context.Amenities
            .AsNoTracking()
            .Select(a => new AmenityDto
            {
                Id = a.Id,
                Name = a.Name
            })
            .OrderBy(a => a.Name)
            .ToListAsync();
    }

    public async Task<AmenityDto> CreateAmenityAsync(CreateAmenityDto dto)
    {
        var exists = await _context.Amenities.AnyAsync(a => a.Name == dto.Name);
        if (exists)
            throw new InvalidOperationException($"Amenity '{dto.Name}' already exists.");

        var amenity = new Amenity
        {
            Name = dto.Name
        };

        _context.Amenities.Add(amenity);
        await _context.SaveChangesAsync();

        return new AmenityDto
        {
            Id = amenity.Id,
            Name = amenity.Name
        };
    }

    public async Task<bool> DeleteAmenityAsync(int id)
    {
        var amenity = await _context.Amenities.FindAsync(id);
        if (amenity == null) return false;

        _context.Amenities.Remove(amenity);
        await _context.SaveChangesAsync();
        return true;
    }
}
