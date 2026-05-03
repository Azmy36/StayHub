import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <header className="dashboard-header">
        <h1 style={{ fontSize: '32px', fontWeight: 700 }}>Hello, {user.fullName}</h1>
        <p style={{ color: 'var(--gray)' }}>Welcome back to your dashboard.</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{user.role}</div>
          <div className="stat-label">Current Role</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">Active</div>
          <div className="stat-label">Account Status</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '80px' }}>
        <div style={{ padding: '32px', border: '1px solid var(--border)', borderRadius: '12px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Quick Actions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Link to="/properties" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <span>🔍</span> Explore more properties
            </Link>
            <Link to="/reservations" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <span>📅</span> View your reservations
            </Link>
            {user.role === 'Host' && (
              <Link to="/properties/new" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <span>🏠</span> List a new property
              </Link>
            )}
          </div>
        </div>
        
        <div style={{ padding: '32px', border: '1px solid var(--border)', borderRadius: '12px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Account Overview</h2>
          <div style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '14px' }}><strong>Name:</strong> {user.fullName}</div>
            <div style={{ fontSize: '14px' }}><strong>Email:</strong> {user.email}</div>
            <div style={{ fontSize: '14px' }}><strong>User ID:</strong> <span style={{ color: 'var(--gray)', fontSize: '12px' }}>{user.userId}</span></div>
          </div>
          <Link to="/profile" className="btn-primary" style={{ display: 'inline-block', backgroundColor: 'var(--dark)' }}>Edit Profile</Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
