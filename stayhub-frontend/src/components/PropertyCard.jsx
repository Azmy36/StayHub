import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  return (
    <Link to={`/properties/${property.id}`} className="card">
      <div className="card-img" style={{ backgroundImage: `url(https://source.unsplash.com/featured/?home,interior&${property.id})`, backgroundSize: 'cover' }}>
        {/* Fallback image if unsplash fails */}
      </div>
      <div className="card-content">
        <div className="card-title">{property.title}</div>
        <div className="card-subtitle">{property.city}</div>
        <div className="card-subtitle">Hosted by {property.hostName}</div>
        <div className="card-price">
          ${property.pricePerNight} <span style={{ fontWeight: 400, color: 'var(--gray)' }}>night</span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
