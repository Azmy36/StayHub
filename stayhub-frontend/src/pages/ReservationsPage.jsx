import { useState, useEffect } from 'react';
import reservationService from '../services/reservationService';
import { useAuth } from '../context/AuthContext';

const ReservationsPage = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const data = user.role === 'Host' 
        ? await reservationService.getHostReservations()
        : await reservationService.getMyReservations();
      setReservations(data);
    } catch (err) {
      console.error('Failed to fetch reservations', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [user.role]);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) return;
    try {
      await reservationService.cancel(id);
      fetchReservations();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel reservation');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await reservationService.updateStatus(id, status);
      fetchReservations();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  if (loading) return <div className="container text-center mt-4">Loading reservations...</div>;

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '32px' }}>
        {user.role === 'Admin' ? 'All Platform Trips' : user.role === 'Host' ? 'Guest Reservations' : 'My Trips'}
      </h1>
      
      {reservations.length === 0 ? (
        <div style={{ padding: '80px 0', border: '1px dashed var(--border)', borderRadius: '12px', textAlign: 'center' }}>
          <p style={{ color: 'var(--gray)', fontSize: '18px' }}>No reservations found.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '24px' }}>
          {reservations.map(res => (
            <div key={res.id} style={{ display: 'flex', gap: '24px', padding: '24px', border: '1px solid var(--border)', borderRadius: '12px' }}>
              <img 
                src={`https://source.unsplash.com/featured/?home,interior&${res.propertyId}`} 
                alt={res.propertyTitle} 
                style={{ width: '120px', height: '120px', borderRadius: '8px', objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 600 }}>{res.propertyTitle}</h3>
                  <span style={{ 
                    padding: '4px 12px', 
                    borderRadius: '20px', 
                    fontSize: '12px', 
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    backgroundColor: res.status === 'Pending' ? '#FFF9C4' : res.status === 'Confirmed' ? '#C8E6C9' : res.status === 'Cancelled' ? '#FFCDD2' : '#F5F5F5',
                    color: res.status === 'Pending' ? '#FBC02D' : res.status === 'Confirmed' ? '#388E3C' : res.status === 'Cancelled' ? '#D32F2F' : '#616161'
                  }}>
                    {res.status}
                  </span>
                </div>
                <p style={{ color: 'var(--gray)', fontSize: '14px' }}>{res.propertyCity}</p>
                <div style={{ marginTop: '12px', fontSize: '14px' }}>
                  {user.role === 'Admin' && <div><strong>Guest:</strong> {res.guestName}</div>}
                  <div><strong>Check-in:</strong> {new Date(res.checkInDate).toLocaleDateString()}</div>
                  <div><strong>Check-out:</strong> {new Date(res.checkOutDate).toLocaleDateString()}</div>
                </div>
                <div style={{ marginTop: '12px', fontWeight: 600 }}>Total: ${res.totalPrice}</div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center' }}>
                {user.role === 'Host' && res.status === 'Pending' && (
                  <>
                    <button className="btn-primary" style={{ backgroundColor: '#2e7d32' }} onClick={() => handleStatusUpdate(res.id, 1)}>Approve</button>
                    <button className="btn-primary" style={{ backgroundColor: '#d32f2f' }} onClick={() => handleStatusUpdate(res.id, 2)}>Reject</button>
                  </>
                )}
                {(res.status === 'Pending' || user.role === 'Admin') && res.status !== 'Cancelled' && res.status !== 'Completed' && (
                  <button onClick={() => handleCancel(res.id)} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'white' }}>
                    {user.role === 'Admin' ? 'Admin Cancel' : 'Cancel'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReservationsPage;
