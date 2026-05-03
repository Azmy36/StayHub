import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo" style={{ fontSize: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          StayHub
        </Link>
        
        <div className="nav-links" style={{ gap: '40px' }}>
          <Link to="/properties" className="nav-link" style={{ fontSize: '18px' }}>Explore</Link>
          <Link to="/services" className="nav-link" style={{ fontSize: '18px' }}>Services</Link>
          
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link" style={{ fontSize: '18px' }}>Dashboard</Link>
              <Link to="/reservations" className="nav-link" style={{ fontSize: '18px' }}>Reservations</Link>
              
              {user.role === 'Host' && (
                <Link to="/properties/new" className="nav-link" style={{ fontSize: '18px' }}>Host Your Home</Link>
              )}
              
              <Link to="/profile" className="nav-link" style={{ fontSize: '18px' }}>Profile</Link>
              
              <button onClick={handleLogout} className="nav-link" style={{ background: 'none', fontSize: '18px', fontWeight: '700', cursor: 'pointer' }}>
                Logout ({user.fullName})
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link" style={{ fontSize: '18px' }}>Log in</Link>
              <Link to="/register" className="btn-primary" style={{ fontSize: '18px', padding: '12px 32px' }}>Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
