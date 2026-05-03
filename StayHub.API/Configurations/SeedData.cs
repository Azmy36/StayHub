using Microsoft.AspNetCore.Identity;
using StayHub.API.Database;
using StayHub.API.Models;

namespace StayHub.API.Configurations;

public static class SeedData
{
    public static async Task Initialize(IServiceProvider serviceProvider)
    {
        var context = serviceProvider.GetRequiredService<ApplicationDbContext>();
        var userManager = serviceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();

        // Seed Roles
        string[] roles = { "Admin", "Host", "Guest" };
        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                await roleManager.CreateAsync(new IdentityRole(role));
            }
        }

        // Seed Admin User
        var adminEmail = "admin@stayhub.com";
        if (await userManager.FindByEmailAsync(adminEmail) == null)
        {
            var adminUser = new ApplicationUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                FullName = "System Admin",
                EmailConfirmed = true
            };

            await userManager.CreateAsync(adminUser, "Admin@123");
            await userManager.AddToRoleAsync(adminUser, "Admin");
        }

        // Seed sample Amenities (Required for the 'Host your home' form)
        if (!context.Amenities.Any())
        {
            context.Amenities.AddRange(
                new Amenity { Name = "Wi-Fi" },
                new Amenity { Name = "Pool" },
                new Amenity { Name = "Free Parking" },
                new Amenity { Name = "Kitchen" },
                new Amenity { Name = "Air Conditioning" },
                new Amenity { Name = "TV" },
                new Amenity { Name = "Washer" },
                new Amenity { Name = "Self Check-in" }
            );
            await context.SaveChangesAsync();
        }
    }
}
