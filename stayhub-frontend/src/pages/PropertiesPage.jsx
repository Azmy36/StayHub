import { useState, useEffect } from 'react';
import propertyService from '../services/propertyService';
import PropertyCard from '../components/PropertyCard';

const PropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await propertyService.getAll();
        setProperties(data);
      } catch (err) {
        console.error('Failed to fetch properties', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  if (loading) return <div className="container text-center mt-4">Loading properties...</div>;

  return (
    <div className="container">
      <header style={{ padding: '40px 0' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700 }}>Find your next stay</h1>
        <p style={{ color: 'var(--gray)' }}>Explore homes from around the world.</p>
      </header>
      
      <div className="grid">
        {properties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
        {properties.length === 0 && <p>No properties found.</p>}
      </div>
    </div>
  );
};

export default PropertiesPage;
