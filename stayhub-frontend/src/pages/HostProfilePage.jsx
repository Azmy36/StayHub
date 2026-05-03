import { useState, useEffect } from 'react';
import hostProfileService from '../services/hostProfileService';

const HostProfilePage = () => {
  const [profile, setProfile] = useState({
    bio: '',
    phoneNumber: '',
    businessName: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isNew, setIsNew] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await hostProfileService.getMyProfile();
        if (data) {
          setProfile(data);
          setIsNew(false);
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setIsNew(true);
        } else {
          console.error('Failed to fetch profile', err);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess(false);
    try {
      if (isNew) {
        await hostProfileService.createProfile(profile);
        setIsNew(false);
      } else {
        await hostProfileService.updateProfile(profile);
      }
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="container text-center mt-4">Loading profile...</div>;

  return (
    <div className="container">
      <div className="form-container" style={{ maxWidth: '600px' }}>
        <h1 className="form-title">Host Profile</h1>
        <p style={{ textAlign: 'center', color: 'var(--gray)', marginBottom: '32px' }}>
          Tell your guests about yourself and your hosting business.
        </p>
        
        {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        {success && <div style={{ color: 'green', marginBottom: '1rem', textAlign: 'center' }}>Profile saved successfully!</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="label">Business Name</label>
            <input
              type="text"
              className="input"
              value={profile.businessName || ''}
              onChange={(e) => setProfile({ ...profile, businessName: e.target.value })}
              placeholder="e.g. Sunny Stays Management"
            />
          </div>
          
          <div className="form-group">
            <label className="label">Phone Number</label>
            <input
              type="tel"
              className="input"
              value={profile.phoneNumber || ''}
              onChange={(e) => setProfile({ ...profile, phoneNumber: e.target.value })}
            />
          </div>
          
          <div className="form-group">
            <label className="label">Bio</label>
            <textarea
              className="input"
              style={{ minHeight: '150px' }}
              value={profile.bio || ''}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              placeholder="Share your hosting story..."
            />
          </div>
          
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }} disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default HostProfilePage;
