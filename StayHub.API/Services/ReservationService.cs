using Microsoft.EntityFrameworkCore;
using StayHub.API.Database;
using StayHub.API.DTOs;
using StayHub.API.Enums;
using StayHub.API.Interfaces;
using StayHub.API.Models;

namespace StayHub.API.Services;

public class ReservationService : IReservationService
{
    private readonly ApplicationDbContext _context;

    public ReservationService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<ReservationDto> CreateReservationAsync(string guestId, CreateReservationDto dto)
    {
        // Validate dates
        if (dto.CheckOutDate <= dto.CheckInDate)
            throw new InvalidOperationException("Check-out date must be after check-in date.");

        if (dto.CheckInDate.Date < DateTime.UtcNow.Date)
            throw new InvalidOperationException("Check-in date cannot be in the past.");

        // Verify property exists and is active
        var property = await _context.Properties
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == dto.PropertyId && p.IsActive);

        if (property == null)
            throw new InvalidOperationException("Property not found or is not available.");

        // Prevent host from booking their own property
        var isHost = await _context.HostProfiles
            .AnyAsync(hp => hp.UserId == guestId && hp.Id == property.HostProfileId);

        if (isHost)
            throw new InvalidOperationException("You cannot book your own property.");

        // Check for overlapping confirmed reservations
        var hasOverlap = await _context.Reservations
            .AnyAsync(r => r.PropertyId == dto.PropertyId
                && r.Status == ReservationStatus.Confirmed
                && r.CheckInDate < dto.CheckOutDate
                && r.CheckOutDate > dto.CheckInDate);

        if (hasOverlap)
            throw new InvalidOperationException("This property is already booked for the selected dates.");

        // Calculate total price
        var nights = (dto.CheckOutDate.Date - dto.CheckInDate.Date).Days;
        var totalPrice = property.PricePerNight * nights;

        var reservation = new Reservation
        {
            GuestId = guestId,
            PropertyId = dto.PropertyId,
            CheckInDate = dto.CheckInDate.ToUniversalTime(),
            CheckOutDate = dto.CheckOutDate.ToUniversalTime(),
            TotalPrice = totalPrice,
            Status = ReservationStatus.Pending,
            CreatedAt = DateTime.UtcNow
        };

        _context.Reservations.Add(reservation);
        await _context.SaveChangesAsync();

        return await GetReservationDtoByIdAsync(reservation.Id);
    }

    public async Task<IEnumerable<ReservationDto>> GetMyReservationsAsync(string guestId, bool isAdmin = false)
    {
        var query = _context.Reservations.AsQueryable();

        if (!isAdmin)
        {
            query = query.Where(r => r.GuestId == guestId);
        }

        return await query
            .AsNoTracking()
            .Select(r => new ReservationDto
            {
                Id = r.Id,
                PropertyId = r.PropertyId,
                PropertyTitle = r.Property.Title,
                PropertyCity = r.Property.City,
                GuestId = r.GuestId,
                GuestName = r.Guest.FullName,
                CheckInDate = r.CheckInDate,
                CheckOutDate = r.CheckOutDate,
                TotalPrice = r.TotalPrice,
                Status = r.Status,
                CreatedAt = r.CreatedAt
            })
            .OrderByDescending(r => r.CreatedAt)
            .ToListAsync();
    }

    public async Task<IEnumerable<ReservationDto>> GetHostReservationsAsync(string hostUserId)
    {
        return await _context.Reservations
            .Where(r => r.Property.HostProfile.UserId == hostUserId)
            .AsNoTracking()
            .Select(r => new ReservationDto
            {
                Id = r.Id,
                PropertyId = r.PropertyId,
                PropertyTitle = r.Property.Title,
                PropertyCity = r.Property.City,
                GuestId = r.GuestId,
                GuestName = r.Guest.FullName,
                CheckInDate = r.CheckInDate,
                CheckOutDate = r.CheckOutDate,
                TotalPrice = r.TotalPrice,
                Status = r.Status,
                CreatedAt = r.CreatedAt
            })
            .OrderByDescending(r => r.CreatedAt)
            .ToListAsync();
    }

    public async Task<ReservationDto?> UpdateReservationStatusAsync(int id, string userId, UpdateReservationStatusDto dto)
    {
        var reservation = await _context.Reservations
            .Include(r => r.Property)
                .ThenInclude(p => p.HostProfile)
            .FirstOrDefaultAsync(r => r.Id == id);

        if (reservation == null) return null;

        // Only the host of the property can update reservation status
        if (reservation.Property.HostProfile.UserId != userId)
            throw new UnauthorizedAccessException("Only the property host can update reservation status.");

        reservation.Status = dto.Status;
        await _context.SaveChangesAsync();

        return await GetReservationDtoByIdAsync(id);
    }

    public async Task<bool> CancelReservationAsync(int id, string userId, bool isAdmin = false)
    {
        var reservation = await _context.Reservations
            .Include(r => r.Property)
                .ThenInclude(p => p.HostProfile)
            .FirstOrDefaultAsync(r => r.Id == id);

        if (reservation == null) return false;

        // Guest can cancel their own, or host can cancel reservations on their property, or Admin can cancel anything
        var isGuest = reservation.GuestId == userId;
        var isHost = reservation.Property.HostProfile.UserId == userId;

        if (!isGuest && !isHost && !isAdmin)
            throw new UnauthorizedAccessException("You can only cancel your own reservations.");

        if (reservation.Status == ReservationStatus.Completed)
            throw new InvalidOperationException("Completed reservations cannot be cancelled.");

        reservation.Status = ReservationStatus.Cancelled;
        await _context.SaveChangesAsync();
        return true;
    }

    private async Task<ReservationDto> GetReservationDtoByIdAsync(int id)
    {
        return await _context.Reservations
            .Where(r => r.Id == id)
            .AsNoTracking()
            .Select(r => new ReservationDto
            {
                Id = r.Id,
                PropertyId = r.PropertyId,
                PropertyTitle = r.Property.Title,
                PropertyCity = r.Property.City,
                GuestId = r.GuestId,
                GuestName = r.Guest.FullName,
                CheckInDate = r.CheckInDate,
                CheckOutDate = r.CheckOutDate,
                TotalPrice = r.TotalPrice,
                Status = r.Status,
                CreatedAt = r.CreatedAt
            })
            .FirstAsync();
    }
}
