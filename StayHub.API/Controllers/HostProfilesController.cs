using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StayHub.API.DTOs;
using StayHub.API.Interfaces;
using System.Security.Claims;

namespace StayHub.API.Controllers;

[ApiController]
[Route("api/host-profiles")]
[Authorize(Roles = "Host,Admin")]
public class HostProfilesController : ControllerBase
{
    private readonly IHostProfileService _hostProfileService;

    public HostProfilesController(IHostProfileService hostProfileService)
    {
        _hostProfileService = hostProfileService;
    }

    [HttpGet("my")]
    public async Task<IActionResult> GetMyProfile()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var profile = await _hostProfileService.GetMyProfileAsync(userId);
        if (profile == null) return NotFound();
        return Ok(profile);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateHostProfileDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        try
        {
            var profile = await _hostProfileService.CreateProfileAsync(userId, dto);
            return Ok(profile);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpPut]
    public async Task<IActionResult> Update([FromBody] UpdateHostProfileDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var profile = await _hostProfileService.UpdateProfileAsync(userId, dto);
        if (profile == null) return NotFound();
        return Ok(profile);
    }
}
