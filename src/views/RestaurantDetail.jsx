import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Clock, MapPin, ArrowLeft, Plus, Minus, Check } from 'lucide-react';
import './RestaurantDetail.css';

export default function RestaurantDetail() {
  const { activeRestaurant, navigate, addToCart } = useApp();
  
  // Customisation Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [itemQuantity, setItemQuantity] = useState(1);

  if (!activeRestaurant) {
    return (
      <div className="detail-error">
        <h3>No restaurant selected</h3>
        <button className="glow-btn" onClick={() => navigate('dashboard')}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  // Open customization modal
  const handleOpenCustomization = (item) => {
    setSelectedItem(item);
    setItemQuantity(1);
    
    // Set default size if available
    if (item.customization && item.customization.sizes && item.customization.sizes.length > 0) {
      setSelectedSize(item.customization.sizes[0]);
    } else {
      setSelectedSize('');
    }
    
    setSelectedExtras([]);
    setIsModalOpen(true);
  };

  const handleToggleExtra = (extra) => {
    setSelectedExtras(prev => 
      prev.includes(extra) 
        ? prev.filter(e => e !== extra) 
        : [...prev, extra]
    );
  };

  // Calculate dynamic price inside modal
  const calculateCurrentModalPrice = () => {
    if (!selectedItem) return 0;
    let price = selectedItem.price;
    
    // Parse size cost
    if (selectedSize) {
      const match = selectedSize.match(/\(+\$([0-9.]+)\)/);
      if (match) price += parseFloat(match[1]);
    }
    
    // Parse extras cost
    selectedExtras.forEach(extra => {
      const match = extra.match(/\(+\$([0-9.]+)\)/);
      if (match) price += parseFloat(match[1]);
    });
    
    return parseFloat((price * itemQuantity).toFixed(2));
  };

  const handleAddConfirm = () => {
    addToCart(selectedItem, itemQuantity, selectedSize, selectedExtras);
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <main className="restaurant-detail-view animate-fade-in">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate('dashboard')} aria-label="Back to dashboard">
        <ArrowLeft size={18} />
        <span>Back to Restaurants</span>
      </button>

      {/* Hero Header Card */}
      <section className="restaurant-hero-card glass-card">
        <img 
          src={activeRestaurant.coverImage} 
          alt={activeRestaurant.name}
          className="detail-hero-img"
        />
        <div className="detail-hero-info">
          {activeRestaurant.promo && (
            <span className="promo-badge-detail">{activeRestaurant.promo}</span>
          )}
          <h1>{activeRestaurant.name}</h1>
          <p className="detail-cuisine">{activeRestaurant.cuisine}</p>
          
          <div className="detail-metrics-row">
            <div className="metric-tag rating">
              <Star size={14} fill="currentColor" />
              <span>{activeRestaurant.rating} ({activeRestaurant.reviewsCount} reviews)</span>
            </div>
            <div className="metric-tag">
              <Clock size={14} />
              <span>{activeRestaurant.deliveryTime}</span>
            </div>
            <div className="metric-tag">
              <MapPin size={14} />
              <span>{activeRestaurant.distance}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu-section">
        <h2 className="menu-section-title">Menu</h2>
        <div className="menu-grid">
          {activeRestaurant.menu.map((item) => (
            <div key={item.id} className="menu-item-card glass-card">
              <div className="menu-item-details">
                <div className="name-veg-row">
                  <span className={item.isVeg ? 'badge-veg' : 'badge-nonveg'} title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'} />
                  <h3 className="menu-item-name">{item.name}</h3>
                </div>
                <span className="menu-item-price">${item.price}</span>
                <p className="menu-item-desc">{item.description}</p>
                
                <button 
                  className="add-to-basket-btn glow-btn"
                  onClick={() => handleOpenCustomization(item)}
                >
                  <Plus size={16} />
                  <span>Add to Basket</span>
                </button>
              </div>

              <div className="menu-item-img-wrapper">
                <img src={item.image} alt={item.name} className="menu-item-img" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customisation Modal */}
      <div 
        className={`modal-backdrop ${isModalOpen ? 'open' : 'hidden'}`}
        onClick={() => setIsModalOpen(false)}
        aria-hidden={!isModalOpen}
      >
        <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
          {selectedItem && (
            <>
              {/* Modal Header */}
              <div className="modal-header">
                <div className="modal-header-title">
                  <span className={selectedItem.isVeg ? 'badge-veg' : 'badge-nonveg'} />
                  <h3>Customize "{selectedItem.name}"</h3>
                </div>
                <button className="modal-close-btn" onClick={() => setIsModalOpen(false)} aria-label="Close modal">
                  <XIcon />
                </button>
              </div>

              {/* Modal Body */}
              <div className="modal-body">
                {/* Size options */}
                {selectedItem.customization?.sizes && selectedItem.customization.sizes.length > 0 && (
                  <div className="custom-section">
                    <h4>Choose Portion / Size</h4>
                    <span className="required-tag">Required</span>
                    <div className="radio-group">
                      {selectedItem.customization.sizes.map((size) => (
                        <label key={size} className={`radio-label ${selectedSize === size ? 'checked' : ''}`}>
                          <input 
                            type="radio" 
                            name="item-size" 
                            value={size}
                            checked={selectedSize === size}
                            onChange={() => setSelectedSize(size)}
                          />
                          <span className="radio-text">{size}</span>
                          <span className="radio-indicator">
                            {selectedSize === size && <Check size={12} />}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Extras/Addons options */}
                {selectedItem.customization?.extras && selectedItem.customization.extras.length > 0 && (
                  <div className="custom-section">
                    <h4>Add Extras / Toppings</h4>
                    <span className="optional-tag">Optional</span>
                    <div className="checkbox-group">
                      {selectedItem.customization.extras.map((extra) => {
                        const isChecked = selectedExtras.includes(extra);
                        return (
                          <label key={extra} className={`checkbox-label ${isChecked ? 'checked' : ''}`}>
                            <input 
                              type="checkbox" 
                              value={extra}
                              checked={isChecked}
                              onChange={() => handleToggleExtra(extra)}
                            />
                            <span className="checkbox-text">{extra}</span>
                            <span className="checkbox-indicator">
                              {isChecked && <Check size={12} />}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Quantity selector */}
                <div className="quantity-section">
                  <h4>Quantity</h4>
                  <div className="modal-quantity-controls">
                    <button 
                      onClick={() => setItemQuantity(prev => Math.max(prev - 1, 1))}
                      disabled={itemQuantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={18} />
                    </button>
                    <span>{itemQuantity}</span>
                    <button 
                      onClick={() => setItemQuantity(prev => prev + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="modal-footer">
                <div className="modal-total-price">
                  <span>Total Price</span>
                  <span>${calculateCurrentModalPrice()}</span>
                </div>
                
                <button className="confirm-add-btn glow-btn" onClick={handleAddConfirm}>
                  Add to Basket
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

// Local helper SVG X icon to reduce dependencies
function XIcon() {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="20" 
      height="20" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
