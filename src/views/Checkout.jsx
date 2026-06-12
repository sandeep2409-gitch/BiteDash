import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, MapPin, CreditCard, Wallet, Landmark, ShieldCheck, ShoppingBag } from 'lucide-react';
import './Checkout.css';

export default function Checkout() {
  const {
    cart,
    cartSubtotal,
    deliveryFee,
    tax,
    cartTotal,
    navigate,
    placeOrder,
    paymentMethod,
    setPaymentMethod
  } = useApp();

  // Form states
  const [address, setAddress] = useState({
    name: 'Pandu R',
    phone: '+91 98765 43210',
    street: 'Flat 402, Sunshine Residency, 12th Main Road',
    city: 'Indiranagar, Bangalore',
    landmark: 'Opposite Metro Station'
  });

  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const errors = {};
    if (!address.name.trim()) errors.name = 'Full name is required';
    if (!address.phone.trim()) errors.phone = 'Phone number is required';
    if (!address.street.trim()) errors.street = 'Street address is required';
    if (!address.city.trim()) errors.city = 'City/Area is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    // Trigger order simulation
    placeOrder(address);
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty animate-fade-in">
        <ShoppingBag size={48} />
        <h3>Your basket is empty</h3>
        <p>You need to add items to your basket before checking out.</p>
        <button className="glow-btn" onClick={() => navigate('dashboard')}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <main className="checkout-view animate-fade-in">
      {/* Back to menu button */}
      <button className="checkout-back-btn" onClick={() => navigate('restaurant-detail')} aria-label="Back to restaurant menu">
        <ArrowLeft size={18} />
        <span>Back to Restaurant</span>
      </button>

      <div className="checkout-layout">
        {/* Checkout Forms (Left Side) */}
        <section className="checkout-form-section">
          <form onSubmit={handleSubmit} className="checkout-form">
            
            {/* Delivery address section */}
            <div className="form-card glass-card">
              <div className="form-header">
                <MapPin className="text-primary" />
                <h3>Delivery Address</h3>
              </div>
              
              <div className="form-body grid-form">
                <div className="form-control full-width">
                  <label htmlFor="name">Contact Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={address.name}
                    onChange={handleInputChange}
                    className={formErrors.name ? 'error' : ''}
                    placeholder="Enter your name"
                  />
                  {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                </div>

                <div className="form-control full-width">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={address.phone}
                    onChange={handleInputChange}
                    className={formErrors.phone ? 'error' : ''}
                    placeholder="Enter contact number"
                  />
                  {formErrors.phone && <span className="error-text">{formErrors.phone}</span>}
                </div>

                <div className="form-control full-width">
                  <label htmlFor="street">Street Address & Flat No.</label>
                  <input
                    type="text"
                    id="street"
                    name="street"
                    value={address.street}
                    onChange={handleInputChange}
                    className={formErrors.street ? 'error' : ''}
                    placeholder="House/Flat No, Apartment, Street Name"
                  />
                  {formErrors.street && <span className="error-text">{formErrors.street}</span>}
                </div>

                <div className="form-control">
                  <label htmlFor="city">City / Area</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={address.city}
                    onChange={handleInputChange}
                    className={formErrors.city ? 'error' : ''}
                    placeholder="e.g. Indiranagar, Bangalore"
                  />
                  {formErrors.city && <span className="error-text">{formErrors.city}</span>}
                </div>

                <div className="form-control">
                  <label htmlFor="landmark">Landmark (Optional)</label>
                  <input
                    type="text"
                    id="landmark"
                    name="landmark"
                    value={address.landmark}
                    onChange={handleInputChange}
                    placeholder="Nearby popular location"
                  />
                </div>
              </div>
            </div>

            {/* Payment method section */}
            <div className="form-card glass-card">
              <div className="form-header">
                <CreditCard className="text-primary" />
                <h3>Payment Method</h3>
              </div>

              <div className="form-body">
                <div className="payment-options">
                  
                  {/* Credit Card option */}
                  <label className={`pay-option-card ${paymentMethod === 'card' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <CreditCard size={20} />
                    <div className="pay-option-text">
                      <span className="pay-title">Credit / Debit Card</span>
                      <span className="pay-subtitle">Visa, Mastercard, RuPay</span>
                    </div>
                  </label>

                  {/* Cash on Delivery option */}
                  <label className={`pay-option-card ${paymentMethod === 'cod' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <Wallet size={20} />
                    <div className="pay-option-text">
                      <span className="pay-title">Cash on Delivery</span>
                      <span className="pay-subtitle">Pay cash or scan QR code at delivery</span>
                    </div>
                  </label>

                  {/* Netbanking option */}
                  <label className={`pay-option-card ${paymentMethod === 'netbanking' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="netbanking"
                      checked={paymentMethod === 'netbanking'}
                      onChange={() => setPaymentMethod('netbanking')}
                    />
                    <Landmark size={20} />
                    <div className="pay-option-text">
                      <span className="pay-title">Net Banking</span>
                      <span className="pay-subtitle">Pay securely using your bank account</span>
                    </div>
                  </label>

                </div>

                {/* Simulated credit card fields */}
                {paymentMethod === 'card' && (
                  <div className="card-fields-container animate-fade-in">
                    <div className="form-control full-width">
                      <label htmlFor="cardNumber">Card Number</label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="number"
                        maxLength="19"
                        value={cardDetails.number}
                        onChange={handleCardChange}
                        placeholder="4111 2222 3333 4444"
                      />
                    </div>
                    <div className="card-sub-fields">
                      <div className="form-control">
                        <label htmlFor="cardExpiry">Expiry Date</label>
                        <input
                          type="text"
                          id="cardExpiry"
                          name="expiry"
                          maxLength="5"
                          value={cardDetails.expiry}
                          onChange={handleCardChange}
                          placeholder="MM/YY"
                        />
                      </div>
                      <div className="form-control">
                        <label htmlFor="cardCvv">CVV Code</label>
                        <input
                          type="password"
                          id="cardCvv"
                          name="cvv"
                          maxLength="3"
                          value={cardDetails.cvv}
                          onChange={handleCardChange}
                          placeholder="•••"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </form>
        </section>

        {/* Order Summary Sidebar (Right Side) */}
        <section className="checkout-summary-section">
          <div className="summary-card glass-card">
            <h3>Order Summary</h3>
            <hr className="summary-divider" />
            
            <div className="summary-items-list">
              {cart.map((item) => (
                <div key={item.cartItemId} className="summary-item">
                  <div className="summary-item-left">
                    <span className="summary-qty">{item.quantity}x</span>
                    <div className="summary-info">
                      <span className="summary-name">{item.name}</span>
                      {item.customization.size && (
                        <span className="summary-customs">{item.customization.size.split(' (')[0]}</span>
                      )}
                    </div>
                  </div>
                  <span className="summary-price">${(item.customPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <hr className="summary-divider" />

            <div className="summary-billing">
              <div className="billing-row">
                <span>Subtotal</span>
                <span>${cartSubtotal}</span>
              </div>
              <div className="billing-row">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee}`}</span>
              </div>
              <div className="billing-row">
                <span>GST (8%)</span>
                <span>${tax}</span>
              </div>
              <hr className="billing-divider" />
              <div className="billing-row grand-total-row">
                <span>Total</span>
                <span>${cartTotal}</span>
              </div>
            </div>

            {/* Simulated secure label */}
            <div className="secure-badge">
              <ShieldCheck size={16} />
              <span>Secure, encrypted checkout transaction</span>
            </div>

            <button 
              type="submit" 
              className="checkout-place-btn glow-btn"
              onClick={handleSubmit}
            >
              Place Order (${cartTotal})
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
