using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayHub.API.DTOs;
using StayHub.API.Interfaces;
using System.Security.Claims;

namespace StayHub.API.Controllers;

[ApiController]
[Route("api/reservations")]
[Authorize]
public class ReservationsController : ControllerBase
{
    private readonly IReservationService _reservationService;

    public ReservationsController(IReservationService reservationService)
    {
        _reservationService = reservationService;
    }

    [HttpPost]
    [Authorize(Roles = "Guest,Admin")]
    public async Task<IActionResult> Create([FromBody] CreateReservationDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        try
        {
            var reservation = await _reservationService.CreateReservationAsync(userId, dto);
            return Ok(reservation);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpGet("my")]
    public async Task<IActionResult> GetMyReservations()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();
        var isAdmin = User.IsInRole("Admin");
        var reservations = await _reservationService.GetMyReservationsAsync(userId, isAdmin);
        return Ok(reservations);
    }

    [HttpGet("host")]
    [Authorize(Roles = "Host,Admin")]
    public async Task<IActionResult> GetHostReservations()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var reservations = await _reservationService.GetHostReservationsAsync(userId);
        return Ok(reservations);
    }

    [HttpPatch("{id}/status")]
    [Authorize(Roles = "Host,Admin")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateReservationStatusDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        try
        {
            var reservation = await _reservationService.UpdateReservationStatusAsync(id, userId, dto);
            if (reservation == null) return NotFound();
            return Ok(reservation);
        }
        catch (UnauthorizedAccessException ex)
        {
            return Forbid(ex.Message);
        }
    }

    [HttpPost("{id}/cancel")]
    public async Task<IActionResult> Cancel(int id)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        try
        {
            var isAdmin = User.IsInRole("Admin");
            var result = await _reservationService.CancelReservationAsync(id, userId, isAdmin);
            if (!result) return NotFound();
            return Ok(new { Message = "Reservation cancelled successfully." });
        }
        catch (UnauthorizedAccessException ex)
        {
            return Forbid(ex.Message);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }
}
