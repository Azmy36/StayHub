# StayHub API — Property Rental & Reservation Management System

StayHub API is a modern, professional, and scalable backend system built with ASP.NET Core. It provides a robust foundation for property rental management, allowing hosts to list properties and guests to make reservations.

This project was developed as a Web Engineering assignment foundation, adhering to strict architectural patterns and best practices while incorporating advanced features suitable for a final-year project.

## 🚀 Key Features

- **Identity & Access Management**: Fully integrated with ASP.NET Identity.
- **Role-Based Authorization**: Distinct permissions for `Admin`, `Host`, and `Guest`.
- **Property Management**: Complete CRUD for listings including metadata like amenities.
- **Reservation System**: Automated price calculation, date overlap validation, and status tracking.
- **Bonus Feature: Background Jobs**: Integrated **Hangfire** for automated daily cleanup of stale reservations.
- **Bonus Feature: Secure Sessions**: Implemented **Refresh Token** rotation flow with HTTP-only cookies.
- **LINQ Optimizations**: Extensive use of `AsNoTracking()` and `Select()` projections for high-performance data retrieval.

---

## 🛠️ Technologies Used

- **ASP.NET Core 10**: The latest high-performance framework for building web APIs.
- **Entity Framework Core**: A modern object-database mapper for .NET.
- **PostgreSQL**: An advanced, enterprise-class open-source relational database.
- **Hangfire**: An open-source framework that performs background processing in .NET applications.
- **JWT (JSON Web Tokens)**: Industry-standard compact, URL-safe means of representing claims to be transferred between two parties.
- **Swagger (Swashbuckle)**: Tool for documenting and testing the API endpoints interactively.

---

## 🔒 Security Spotlight: HTTP-Only Cookies

In this project, **Refresh Tokens** are sent to the client via **HTTP-only cookies**. This is a critical security standard for several reasons:

1. **XSS Protection**: HTTP-only cookies cannot be accessed through Client-Side JavaScript. This makes it impossible for an attacker to steal the session token even if they find a Cross-Site Scripting (XSS) vulnerability.
2. **CSRF Mitigation**: When combined with `SameSite=Strict` or `SameSite=Lax`, cookies provide a strong defense against Cross-Site Request Forgery (CSRF).
3. **Session Persistence**: Cookies allow the browser to automatically attach the token to requests without manual storage logic in the frontend, simplifying the client implementation while enhancing security.

---

## 📖 API Documentation

The API endpoints are fully documented via Swagger. Once the app is running, visit:
`https://localhost:<port>/swagger`

### Main Modules:
- `Auth`: Registration, Login, and Token Refresh.
- `Properties`: Listing and management (Host/Admin only).
- `Reservations`: Booking flow and status management.
- `Amenities`: Metadata management for properties.
- `Host Profiles`: Extended information for property owners.
- `Admin`: System-wide user reports.

---

## 🏃 Getting Started

### Prerequisites
- .NET 10 SDK
- PostgreSQL database

### Installation & Run

1. **Database Setup**:
   Create a database named `stayhub_db` in PostgreSQL.
   Update the connection string in `appsettings.json` if your password or port differs:
   ```json
   "DefaultConnection": "Host=localhost;Database=stayhub_db;Username=postgres;Password=your_password;Port=5432"
   ```

2. **Apply Migrations**:
   Run the following commands in the project directory:
   ```powershell
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```

3. **Run Application**:
   ```powershell
   dotnet run
   ```

4. **Default Admin Account**:
   - **Email**: `admin@stayhub.com`
   - **Password**: `Admin@123`

---

## 📝 Assignment Alignment

This project satisfies all mandatory requirements:
- ✅ **Relationships**: 1:1 (User-Host), 1:N (Host-Property, Property-Reservation), M:N (Property-Amenity).
- ✅ **Services**: Specialized logic for Auth, Properties, Reservations, Amenities, and Profiles.
- ✅ **DTOs**: Distinct models for input validation and output projection.
- ✅ **LINQ**: Optimized read queries with `AsNoTracking()` and DTO `Select()` projections.
- ✅ **Auth**: JWT-based authentication with Role-based authorization.
- ✅ **Bonus**: Hangfire Background Jobs + Refresh Token flow.
