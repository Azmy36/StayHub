using StayHub.API.Database;
using StayHub.API.Enums;

namespace StayHub.API.Jobs;

public class ReservationCleanupJob
{
    private readonly ApplicationDbContext _context;

    public ReservationCleanupJob(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task CleanupStaleReservations()
    {
        // Cancel stale pending reservations (older than 48 hours)
        var staleDate = DateTime.UtcNow.AddHours(-48);
        var staleReservations = _context.Reservations
            .Where(r => r.Status == ReservationStatus.Pending && r.CreatedAt < staleDate);

        foreach (var reservation in staleReservations)
        {
            reservation.Status = ReservationStatus.Cancelled;
        }

        // Mark past confirmed reservations as completed
        var pastConfirmed = _context.Reservations
            .Where(r => r.Status == ReservationStatus.Confirmed && r.CheckOutDate < DateTime.UtcNow);

        foreach (var reservation in pastConfirmed)
        {
            reservation.Status = ReservationStatus.Completed;
        }

        await _context.SaveChangesAsync();
    }
}
