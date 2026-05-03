import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, we'd call an API here. 
    // For the demo, we'll show success.
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div className="form-container" style={{ maxWidth: '600px' }}>
        <h1 className="form-title">Account Settings</h1>
        <p style={{ textAlign: 'center', color: 'var(--gray)', marginBottom: '32px' }}>
          Manage your personal information and account security.
        </p>

        {success && (
          <div style={{ backgroundColor: '#C8E6C9', color: '#2E7D32', padding: '12px', borderRadius: '8px', marginBottom: '24px', textAlign: 'center' }}>
            Profile updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="label">Full Name</label>
            <input
              type="text"
              className="input"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="label">Email Address</label>
            <input
              type="email"
              className="input"
              value={formData.email}
              disabled
              style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
            />
            <p style={{ fontSize: '12px', color: 'var(--gray)', marginTop: '4px' }}>Email cannot be changed for security.</p>
          </div>

          <div className="form-group">
            <label className="label">User Role</label>
            <input
              type="text"
              className="input"
              value={user?.role}
              disabled
              style={{ backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
            Save Changes
          </button>
        </form>

        <div style={{ marginTop: '40px', paddingTop: '32px', borderTop: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#d32f2f', marginBottom: '8px' }}>Danger Zone</h3>
          <p style={{ fontSize: '14px', color: 'var(--gray)', marginBottom: '16px' }}>Once you delete your account, there is no going back. Please be certain.</p>
          <button 
            className="btn-primary" 
            style={{ backgroundColor: 'white', color: '#d32f2f', border: '1px solid #d32f2f' }}
            onClick={() => alert('Account deletion is disabled for the demo.')}
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
