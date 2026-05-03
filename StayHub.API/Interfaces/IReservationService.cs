using StayHub.API.DTOs;

namespace StayHub.API.Interfaces;

public interface IReservationService
{
    Task<ReservationDto> CreateReservationAsync(string guestId, CreateReservationDto dto);
    Task<IEnumerable<ReservationDto>> GetMyReservationsAsync(string guestId, bool isAdmin = false);
    Task<IEnumerable<ReservationDto>> GetHostReservationsAsync(string hostUserId);
    Task<ReservationDto?> UpdateReservationStatusAsync(int id, string userId, UpdateReservationStatusDto dto);
    Task<bool> CancelReservationAsync(int id, string userId, bool isAdmin = false);
}
