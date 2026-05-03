import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import propertyService from '../services/propertyService';
import amenityService from '../services/amenityService';

const CreatePropertyPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    city: '',
    address: '',
    pricePerNight: '',
    maxGuests: 1,
    amenityIds: []
  });
  const [amenities, setAmenities] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAmenities = async () => {
      try {
        const data = await amenityService.getAll();
        setAmenities(data);
      } catch (err) {
        console.error('Failed to fetch amenities', err);
      }
    };
    fetchAmenities();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = {
        ...formData,
        pricePerNight: parseFloat(formData.pricePerNight),
        maxGuests: parseInt(formData.maxGuests)
      };
      const created = await propertyService.create(data);
      navigate(`/properties/${created.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create property');
    } finally {
      setLoading(false);
    }
  };

  const handleAmenityChange = (id) => {
    const updated = formData.amenityIds.includes(id)
      ? formData.amenityIds.filter(aId => aId !== id)
      : [...formData.amenityIds, id];
    setFormData({ ...formData, amenityIds: updated });
  };

  return (
    <div className="container">
      <div className="form-container" style={{ maxWidth: '700px' }}>
        <h1 className="form-title">Host your home</h1>
        {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="label">Title</label>
            <input
              type="text"
              className="input"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              placeholder="e.g. Cozy Beachfront Apartment"
            />
          </div>
          
          <div className="form-group">
            <label className="label">Description</label>
            <textarea
              className="input"
              style={{ minHeight: '120px' }}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="label">City</label>
              <input
                type="text"
                className="input"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="label">Price per night ($)</label>
              <input
                type="number"
                className="input"
                value={formData.pricePerNight}
                onChange={(e) => setFormData({ ...formData, pricePerNight: e.target.value })}
                required
                min="1"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label className="label">Address</label>
            <input
              type="text"
              className="input"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="label">Max Guests</label>
            <input
              type="number"
              className="input"
              value={formData.maxGuests}
              onChange={(e) => setFormData({ ...formData, maxGuests: e.target.value })}
              required
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label className="label">Amenities</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              {amenities.map(amenity => (
                <label key={amenity.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                  <input
                    type="checkbox"
                    checked={formData.amenityIds.includes(amenity.id)}
                    onChange={() => handleAmenityChange(amenity.id)}
                  />
                  {amenity.name}
                </label>
              ))}
            </div>
          </div>
          
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '24px' }} disabled={loading}>
            {loading ? 'Creating property...' : 'Create Property'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePropertyPage;
