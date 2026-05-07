import { FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import './PropertyCard.css';

const tagColors = {
  Exclusive: '#8B5E3C',
  New: '#2D6A4F',
  Featured: '#1D3A6B',
  Premium: '#5B2C6F',
  'Rare Find': '#7B3F00',
  Investment: '#154360',
};

const PropertyCard = ({ property }) => {
  const { title, location, price, beds, baths, sqft, type, tag, image } = property;

  return (
    <article className="card">
      <div className="card__image-wrap">
        <img src={image} alt={title} className="card__image" loading="lazy" />
        <div className="card__overlay" />
        <span className="card__tag" style={{ background: tagColors[tag] || '#444' }}>
          {tag}
        </span>
        <span className="card__type">{type}</span>
      </div>

      <div className="card__body">
        <div className="card__top">
          <div>
            <h3 className="card__title">{title}</h3>
            <p className="card__location">
              <svg width="11" height="14" viewBox="0 0 11 14" fill="none">
                <path d="M5.5 0C2.46 0 0 2.46 0 5.5c0 4.125 5.5 8.5 5.5 8.5S11 9.625 11 5.5C11 2.46 8.54 0 5.5 0zm0 7.5A2 2 0 1 1 5.5 3.5a2 2 0 0 1 0 4z" fill="currentColor"/>
              </svg>
              {location}
            </p>
          </div>
          <p className="card__price">{price}</p>
        </div>

        <div className="card__divider" />

        <div className="card__specs">
          <span><FaBed /> {beds} Beds</span>
          <span><FaBath /> {baths} Baths</span>
          <span><FaRulerCombined /> {sqft} ft²</span>
        </div>

        <a href="#contact" className="card__btn">View Details</a>
      </div>
    </article>
  );
};

export default PropertyCard;
