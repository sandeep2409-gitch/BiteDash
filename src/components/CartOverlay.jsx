import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './CartOverlay.css';

export default function CartOverlay() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    deliveryFee,
    tax,
    cartTotal,
    navigate
  } = useApp();

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('checkout');
  };

  return (
    <div 
      className={`cart-overlay-wrapper ${isCartOpen ? 'open' : 'hidden'}`}
      onClick={() => setIsCartOpen(false)}
      aria-hidden={!isCartOpen}
    >
      <div 
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()} /* Prevents closing drawer when clicking inside it */
      >
        {/* Drawer Header */}
        <div className="cart-header">
          <div className="cart-title-row">
            <ShoppingBag size={20} className="text-primary" />
            <h2>My Basket</h2>
            <span className="items-count-tag">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} items
            </span>
          </div>
          <button 
            className="close-drawer-btn" 
            onClick={() => setIsCartOpen(false)}
            aria-label="Close basket"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Body */}
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <div className="empty-icon-wrapper">
                <ShoppingBag size={48} />
              </div>
              <h3>Your basket is empty</h3>
              <p>Add some delicious meals from your favourite restaurants to get started!</p>
              <button className="glow-btn" onClick={() => setIsCartOpen(false)}>
                Browse Restaurants
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.cartItemId} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    
                    {/* Customisations List */}
                    {(item.customization.size || (item.customization.extras && item.customization.extras.length > 0)) && (
                      <div className="cart-item-customizations">
                        {item.customization.size && (
                          <span className="custom-tag">{item.customization.size.split(' (')[0]}</span>
                        )}
                        {item.customization.extras?.map(extra => (
                          <span key={extra} className="custom-tag">+{extra.split(' (')[0]}</span>
                        ))}
                      </div>
                    )}
                    
                    <div className="cart-item-price-row">
                      <span className="cart-item-price">${(item.customPrice * item.quantity).toFixed(2)}</span>
                      <span className="cart-item-unit-price">(${item.customPrice} each)</span>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    {/* Quantity selectors */}
                    <div className="quantity-controls">
                      <button 
                        onClick={() => updateCartQuantity(item.cartItemId, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.cartItemId, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Delete Item */}
                    <button 
                      className="delete-item-btn" 
                      onClick={() => removeFromCart(item.cartItemId)}
                      aria-label={`Remove ${item.name} from basket`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Footer Price Calculations */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="price-summary">
              <div className="price-row">
                <span>Subtotal</span>
                <span>${cartSubtotal}</span>
              </div>
              <div className="price-row">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee}`}</span>
              </div>
              <div className="price-row">
                <span>GST & Restaurant Charges (8%)</span>
                <span>${tax}</span>
              </div>
              <hr className="footer-divider" />
              <div className="price-row grand-total">
                <span>Total Amount</span>
                <span>${cartTotal}</span>
              </div>
            </div>

            <button className="checkout-cta-btn glow-btn" onClick={handleCheckoutClick}>
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
