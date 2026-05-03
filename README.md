# StayHub - Premium Vacation Rental Platform

StayHub is a full-stack vacation rental application built with a modern React frontend and a robust ASP.NET Core Web API. It provides a complete experience for browsing, booking, and managing properties with specialized administrative controls.

![Home Page](screenshots/home.png)

## ✨ Core Features
- **Super Admin Powers**: Global oversight allowing administrators to cancel any trip or delete properties for moderation.
- **Account Overview**: Real-time dashboard showing user details, role, and unique identification.
- **Role-Based Access**: Specialized workflows for **Guests** (Booking) and **Hosts** (Listing management).
- **Simplified Auth**: Streamlined registration for live demonstrations with minimal password restrictions.
- **Premium UI**: Modern design featuring Glassmorphism, smooth gradients, and custom SVG iconography.

## 🛠️ Technology Stack

### Frontend
- **Framework**: React.js (Vite)
- **State Management**: Context API
- **Client**: Axios
- **Design**: Vanilla CSS Modern System

### Backend
- **Framework**: ASP.NET Core 10 Web API
- **Database**: Entity Framework Core (In-Memory for demo volatility)
- **Identity**: ASP.NET Core Identity with JWT

## 🚀 Setup & Run

The application uses an **In-Memory database**. All accounts must be registered during the session.

### 1. Run the Backend
```bash
cd StayHub
dotnet run --project StayHub.API/StayHub.API.csproj
```
*API: http://localhost:5011*

### 2. Run the Frontend
```bash
cd stayhub-frontend
npm install
npm run dev
```
*App: http://localhost:5173*

## 📡 API Architecture
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Dynamic user creation |
| POST | `/api/reservations/{id}/cancel` | Global Admin cancellation |
| DELETE | `/api/properties/{id}` | Property moderation |
| GET | `/api/reservations/all` | Admin platform-wide view |

## 📸 Screen Gallery

### Dashboard & Profile
![Dashboard Overview](screenshots/dashboard.png)
*Detailed Account Overview and role-specific actions.*

![User Profile](screenshots/profile.png)
*Functional profile management and account security view.*

### Management & Reservations
![Explore Properties](screenshots/explore.png)
*Browse properties from across the platform.*

![Admin Moderation](screenshots/property_detail.png)
*Admin-only view showing property moderation and deletion controls.*

![Trip Management](screenshots/reservations.png)
*Global reservation management with Admin Cancel functionality.*

---
*Developed for Academic Presentation - 2026*
