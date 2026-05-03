import { useState, useEffect } from 'react';
import amenityService from '../services/amenityService';
import { useAuth } from '../context/AuthContext';

const AmenitiesPage = () => {
  const { user } = useAuth();
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [error, setError] = useState('');

  const fetchAmenities = async () => {
    try {
      const data = await amenityService.getAll();
      setAmenities(data);
    } catch (err) {
      console.error('Failed to fetch amenities', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAmenities();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await amenityService.create({ name: newName });
      setNewName('');
      fetchAmenities();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create amenity');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this amenity?')) return;
    try {
      await amenityService.delete(id);
      fetchAmenities();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete amenity');
    }
  };

  if (loading) return <div className="container text-center mt-4">Loading amenities...</div>;

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <header style={{ marginBottom: '60px' }}>
        <h1 style={{ fontSize: '42px', fontWeight: 800 }}>Available Services</h1>
        <p style={{ color: 'var(--gray)', fontSize: '20px' }}>Discover all the features our properties can offer.</p>
      </header>

      {user?.role === 'Admin' && (
        <div className="form-container" style={{ margin: '0 0 60px 0', maxWidth: '600px' }}>
          <h2 style={{ fontSize: '22px', marginBottom: '24px' }}>Add New Service</h2>
          {error && <p style={{ color: 'red', fontSize: '16px', marginBottom: '16px' }}>{error}</p>}
          <form onSubmit={handleCreate} style={{ display: 'flex', gap: '12px' }}>
            <input 
              className="input" 
              placeholder="e.g. Free Wi-Fi" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">Add</button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
        {amenities.map(amenity => (
          <div key={amenity.id} style={{ 
            padding: '24px', 
            border: '1px solid var(--border)', 
            borderRadius: '16px', 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: 'var(--light)',
            fontWeight: '600',
            fontSize: '18px'
          }}>
            <span>• {amenity.name}</span>
            {user?.role === 'Admin' && (
              <button 
                onClick={() => handleDelete(amenity.id)} 
                style={{ background: 'none', color: 'red', fontSize: '18px' }}
                title="Delete"
              >
                &times;
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesPage;
