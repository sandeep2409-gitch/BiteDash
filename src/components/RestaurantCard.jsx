import React from 'react';
import { Star, Clock, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './RestaurantCard.css';

export default function RestaurantCard({ restaurant }) {
  const { selectRestaurant } = useApp();

  return (
    <div 
      className="restaurant-card glass-card" 
      onClick={() => selectRestaurant(restaurant)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          selectRestaurant(restaurant);
        }
      }}
      aria-label={`View menu of ${restaurant.name}, rated ${restaurant.rating} stars`}
    >
      {/* Cover Image Container */}
      <div className="card-media-wrapper">
        <img 
          src={restaurant.coverImage} 
          alt={restaurant.name}
          className="card-media"
          loading="lazy"
        />
        
        {/* Promotional Banner Overlay */}
        {restaurant.promo && (
          <div className="promo-badge">
            <span>{restaurant.promo}</span>
          </div>
        )}

        {/* Floating Rating Badge */}
        <div className="rating-badge">
          <Star size={14} fill="currentColor" />
          <span>{restaurant.rating}</span>
        </div>
      </div>

      {/* Card Details */}
      <div className="card-info">
        <div className="card-header-row">
          <h3 className="restaurant-title">{restaurant.name}</h3>
          <span className="price-tag">{restaurant.priceRange}</span>
        </div>

        <p className="cuisine-tags">{restaurant.cuisine}</p>

        <hr className="divider" />

        <div className="delivery-metrics">
          <div className="metric-item">
            <Clock size={15} />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="metric-separator">•</div>
          <div className="metric-item">
            <MapPin size={15} />
            <span>{restaurant.distance}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
