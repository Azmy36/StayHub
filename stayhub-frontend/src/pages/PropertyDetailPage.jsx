import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import propertyService from '../services/propertyService';
import reservationService from '../services/reservationService';
import { useAuth } from '../context/AuthContext';

const PropertyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({ checkInDate: '', checkOutDate: '' });
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const data = await propertyService.getById(id);
        setProperty(data);
      } catch (err) {
        console.error('Failed to fetch property', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setBookingError('');
    try {
      await reservationService.create({
        propertyId: parseInt(id),
        ...bookingData
      });
      setBookingSuccess(true);
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Failed to create reservation');
    }
  };

  if (loading) return <div className="container text-center mt-4">Loading...</div>;
  if (!property) return <div className="container text-center mt-4">Property not found.</div>;

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <h1 style={{ fontSize: '26px', fontWeight: 600, marginBottom: '8px' }}>{property.title}</h1>
      <p style={{ color: 'var(--gray)', textDecoration: 'underline', marginBottom: '24px' }}>{property.city}, {property.address}</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '48px' }}>
        <div>
          <img 
            src={`https://source.unsplash.com/featured/?home,interior&${id}`} 
            alt={property.title} 
            style={{ width: '100%', borderRadius: '12px', height: '400px', objectFit: 'cover', marginBottom: '32px' }}
          />
          
          <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '32px', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>Hosted by {property.hostName}</h2>
            {property.hostBio && <p style={{ color: 'var(--gray)' }}>{property.hostBio}</p>}
          </div>
          
          <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: '32px', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '22px', marginBottom: '16px' }}>About this place</h2>
            <p style={{ whiteSpace: 'pre-wrap' }}>{property.description}</p>
          </div>
          
          <div>
            <h2 style={{ fontSize: '22px', marginBottom: '16px' }}>What this place offers</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {property.amenities.map((amenity, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>✅</span> {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div>
          <div className="form-container" style={{ margin: 0, width: '100%', position: 'sticky', top: '100px' }}>
            <div style={{ fontSize: '22px', fontWeight: 600, marginBottom: '24px' }}>
              ${property.pricePerNight} <span style={{ fontWeight: 400, fontSize: '16px', color: 'var(--gray)' }}>night</span>
            </div>
            
            {bookingSuccess ? (
              <div style={{ color: 'green', textAlign: 'center' }}>
                <p style={{ fontWeight: 600 }}>Booking successful!</p>
                <button className="btn-primary mt-4" onClick={() => navigate('/reservations')}>View my reservations</button>
              </div>
            ) : (
              <form onSubmit={handleBooking}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '16px' }}>
                  <div style={{ padding: '10px', borderRight: '1px solid var(--border)' }}>
                    <label style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>Check-in</label>
                    <input 
                      type="date" 
                      style={{ border: 'none', width: '100%', fontSize: '14px', outline: 'none' }} 
                      required
                      value={bookingData.checkInDate}
                      onChange={(e) => setBookingData({ ...bookingData, checkInDate: e.target.value })}
                    />
                  </div>
                  <div style={{ padding: '10px' }}>
                    <label style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}>Check-out</label>
                    <input 
                      type="date" 
                      style={{ border: 'none', width: '100%', fontSize: '14px', outline: 'none' }} 
                      required
                      value={bookingData.checkOutDate}
                      onChange={(e) => setBookingData({ ...bookingData, checkOutDate: e.target.value })}
                    />
                  </div>
                </div>
                
                {bookingError && <p style={{ color: 'red', fontSize: '14px', marginBottom: '16px' }}>{bookingError}</p>}
                
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  {user ? 'Reserve' : 'Log in to reserve'}
                </button>
                <p style={{ fontSize: '14px', textAlign: 'center', marginTop: '16px', color: 'var(--gray)' }}>You won't be charged yet</p>
              </form>
            )}
            {user?.role === 'Admin' && (
              <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                <button 
                  className="btn-primary" 
                  style={{ width: '100%', backgroundColor: '#d32f2f' }}
                  onClick={async () => {
                    if (window.confirm('ADMIN: Are you sure you want to delete this property forever?')) {
                      try {
                        await propertyService.delete(id);
                        navigate('/properties');
                      } catch (err) {
                        alert('Failed to delete property');
                      }
                    }
                  }}
                >
                  Delete Property (Admin)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
