using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using StayHub.API.Models;

namespace StayHub.API.Database;

public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    public DbSet<HostProfile> HostProfiles { get; set; }
    public DbSet<Property> Properties { get; set; }
    public DbSet<Reservation> Reservations { get; set; }
    public DbSet<Amenity> Amenities { get; set; }
    public DbSet<PropertyAmenity> PropertyAmenities { get; set; }
    public DbSet<RefreshToken> RefreshTokens { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // 1:1 — User ↔ HostProfile
        builder.Entity<HostProfile>()
            .HasOne(hp => hp.User)
            .WithOne(u => u.HostProfile)
            .HasForeignKey<HostProfile>(hp => hp.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<HostProfile>()
            .HasIndex(hp => hp.UserId)
            .IsUnique();

        // 1:N — HostProfile → Properties
        builder.Entity<Property>()
            .HasOne(p => p.HostProfile)
            .WithMany(hp => hp.Properties)
            .HasForeignKey(p => p.HostProfileId)
            .OnDelete(DeleteBehavior.Cascade);

        // 1:N — User (Guest) → Reservations
        builder.Entity<Reservation>()
            .HasOne(r => r.Guest)
            .WithMany(u => u.Reservations)
            .HasForeignKey(r => r.GuestId)
            .OnDelete(DeleteBehavior.Restrict);

        // 1:N — Property → Reservations
        builder.Entity<Reservation>()
            .HasOne(r => r.Property)
            .WithMany(p => p.Reservations)
            .HasForeignKey(r => r.PropertyId)
            .OnDelete(DeleteBehavior.Restrict);

        // M:N — Property ↔ Amenity (via PropertyAmenity join table)
        builder.Entity<PropertyAmenity>()
            .HasKey(pa => new { pa.PropertyId, pa.AmenityId });

        builder.Entity<PropertyAmenity>()
            .HasOne(pa => pa.Property)
            .WithMany(p => p.PropertyAmenities)
            .HasForeignKey(pa => pa.PropertyId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<PropertyAmenity>()
            .HasOne(pa => pa.Amenity)
            .WithMany(a => a.PropertyAmenities)
            .HasForeignKey(pa => pa.AmenityId)
            .OnDelete(DeleteBehavior.Cascade);

        // 1:N — User → RefreshTokens
        builder.Entity<RefreshToken>()
            .HasOne(rt => rt.User)
            .WithMany(u => u.RefreshTokens)
            .HasForeignKey(rt => rt.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        // Decimal precision
        builder.Entity<Property>()
            .Property(p => p.PricePerNight)
            .HasColumnType("decimal(10,2)");

        builder.Entity<Reservation>()
            .Property(r => r.TotalPrice)
            .HasColumnType("decimal(10,2)");

        // Index on Amenity name for quick lookups
        builder.Entity<Amenity>()
            .HasIndex(a => a.Name)
            .IsUnique();
    }
}
