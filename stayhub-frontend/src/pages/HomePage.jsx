import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div>
      <section style={{ 
        height: '750px', 
        background: 'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '80px', fontWeight: 900, marginBottom: '24px', letterSpacing: '-1px' }}>Find your next adventure.</h1>
          <p style={{ fontSize: '26px', marginBottom: '48px', opacity: 0.9 }}>Discover homes, villas, and apartments all around the world.</p>
          <Link to="/properties" className="btn-primary" style={{ padding: '20px 48px', fontSize: '20px' }}>
            Start Exploring
          </Link>
        </div>
      </section>

      <section className="container" style={{ padding: '120px 40px' }}>
        <h2 style={{ fontSize: '40px', fontWeight: 800, marginBottom: '60px', textAlign: 'center' }}>Why choose StayHub?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '24px' }}>
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '16px' }}>Unique Homes</h3>
            <p style={{ color: 'var(--gray)', fontSize: '18px', lineHeight: '1.6' }}>From cozy cabins to luxury penthouses, find exactly what you're looking for.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '24px' }}>
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '16px' }}>Trusted Hosts</h3>
            <p style={{ color: 'var(--gray)', fontSize: '18px', lineHeight: '1.6' }}>All our hosts are verified and rated by our community to ensure your safety.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '24px' }}>
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '16px' }}>Seamless Booking</h3>
            <p style={{ color: 'var(--gray)', fontSize: '18px', lineHeight: '1.6' }}>Book your stay with just a few clicks. No hidden fees, no stress.</p>
          </div>
        </div>
      </section>
      
      <section style={{ backgroundColor: 'var(--light)', padding: '120px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '24px' }}>Ready to host?</h2>
          <p style={{ fontSize: '20px', color: 'var(--gray)', marginBottom: '48px' }}>Join our community of hosts and start earning today.</p>
          <Link to="/register" className="btn-primary" style={{ backgroundColor: 'var(--dark)', padding: '18px 40px' }}>Get Started</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
