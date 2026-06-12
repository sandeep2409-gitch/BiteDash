import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Check, Clock, Phone, MapPin, Bike, ShoppingBag, ArrowRight } from 'lucide-react';
import './OrderStatus.css';

export default function OrderStatus() {
  const {
    activeRestaurant,
    deliveryAddress,
    orderStatus,
    orderTimeRemaining,
    driverPosition,
    cartTotal,
    navigate,
    setOrderStatus
  } = useApp();

  // Reset order status when viewing dashboard
  const handleHomeClick = () => {
    setOrderStatus('none');
    navigate('dashboard');
  };

  // Helper to format steps
  const steps = [
    { key: 'confirmed', label: 'Order Placed', desc: 'We have received your order' },
    { key: 'preparing', label: 'Preparing', desc: 'Chef is preparing your fresh meal' },
    { key: 'delivering', label: 'Out for Delivery', desc: 'Rider is carrying your hot meal' },
    { key: 'arrived', label: 'Arrived', desc: 'Delicious meal at your doorstep!' }
  ];

  // Helper to find index of current status
  const currentStepIndex = steps.findIndex(step => step.key === orderStatus);

  // SVG Coordinates for mapping simulation
  // User is at the destination: (280, 240)
  // Restaurant is at the source: (60, 60)
  // Driver moves along the path
  const startX = 80;
  const startY = 80;
  const destX = 320;
  const destY = 280;
  
  // Interpolated driver position on SVG canvas
  const progress = driverPosition.progress;
  const driverX = startX + ((destX - startX) * progress) / 100;
  const driverY = startY + ((destY - startY) * progress) / 100;

  return (
    <main className="order-status-view animate-fade-in">
      <div className="status-grid-layout">
        
        {/* Status timeline (Left Column) */}
        <section className="status-timeline-section glass-card">
          <div className="status-title-area">
            <span className="order-code">ORDER ID: #BD-{Math.floor(100000 + Math.random() * 900000)}</span>
            <h2>Track Your Order</h2>
            {activeRestaurant && <p className="from-restaurant">from <strong>{activeRestaurant.name}</strong></p>}
          </div>

          <hr className="status-divider" />

          {/* Timeline steps */}
          <div className="timeline-steps">
            {steps.map((step, index) => {
              const isCompleted = index < currentStepIndex || orderStatus === 'arrived';
              const isActive = index === currentStepIndex && orderStatus !== 'arrived';
              const isPast = index <= currentStepIndex;

              return (
                <div 
                  key={step.key} 
                  className={`timeline-step-row ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
                >
                  <div className="step-indicator-wrapper">
                    <div className="step-circle">
                      {isCompleted ? <Check size={14} strokeWidth={3} /> : <div className="inner-dot" />}
                    </div>
                    {index < steps.length - 1 && <div className="step-line" />}
                  </div>

                  <div className="step-text">
                    <h4 className="step-label">{step.label}</h4>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Time Remaining Estimation Card */}
          {orderStatus !== 'arrived' ? (
            <div className="eta-container glass">
              <Clock size={24} className="text-primary animate-pulse" />
              <div className="eta-info">
                <span>Estimated Delivery Time</span>
                <h3>{orderTimeRemaining} minutes remaining</h3>
              </div>
            </div>
          ) : (
            <div className="arrived-container glass">
              <div className="arrived-check">
                <Check size={28} />
              </div>
              <div className="eta-info">
                <span>Status Update</span>
                <h3>Your food has arrived!</h3>
                <p>Enjoy your meal and tell us about your experience.</p>
              </div>
            </div>
          )}
        </section>

        {/* Live Tracking Map (Right Column) */}
        <section className="map-tracking-section glass-card">
          <h3 className="tracking-header">Live Location Tracker</h3>
          
          <div className="map-container">
            {/* Custom SVG stylized map */}
            <svg viewBox="0 0 400 360" className="svg-map">
              {/* Map roads grid */}
              <defs>
                <pattern id="road-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <rect width="40" height="40" fill="none" />
                  <path d="M 0 20 L 40 20 M 20 0 L 20 40" stroke="var(--border)" strokeWidth="1" opacity="0.3" />
                </pattern>
              </defs>
              
              <rect width="100%" height="100%" fill="var(--background)" />
              <rect width="100%" height="100%" fill="url(#road-grid)" />

              {/* Major Roads (Paths) */}
              <path d="M 50,80 L 350,80 L 350,280 L 50,280 Z" fill="none" stroke="hsl(var(--muted))" strokeWidth="12" strokeLinejoin="round" />
              <path d="M 80,80 L 80,280 L 320,280 L 320,80 Z" fill="none" stroke="hsl(var(--muted-foreground) / 0.15)" strokeWidth="8" strokeLinejoin="round" />

              {/* Diagonal connecting lanes */}
              <line x1="80" y1="80" x2="320" y2="280" stroke="hsl(var(--primary) / 0.1)" strokeWidth="6" strokeDasharray="5,5" />

              {/* Active Delivery Route path */}
              <path 
                d={`M ${startX},${startY} L ${destX},${destY}`} 
                fill="none" 
                stroke="hsl(var(--primary) / 0.4)" 
                strokeWidth="4" 
                strokeDasharray="4,4" 
              />

              {/* Destination Point (User location) */}
              <g transform={`translate(${destX}, ${destY})`}>
                <circle r="22" fill="hsl(var(--secondary) / 0.15)" />
                <circle r="12" fill="hsl(var(--secondary) / 0.3)" />
                <circle r="6" fill="hsl(var(--secondary))" />
                {/* Floating flag */}
                <path d="M-6,-15 L6,-15 L4,-9 L-6,-9 Z" fill="hsl(var(--secondary))" />
                <line x1="-6" y1="-15" x2="-6" y2="-6" stroke="hsl(var(--secondary))" strokeWidth="2" />
              </g>

              {/* Source Point (Restaurant location) */}
              <g transform={`translate(${startX}, ${startY})`}>
                <circle r="18" fill="hsl(var(--primary) / 0.15)" />
                <circle r="10" fill="hsl(var(--primary) / 0.3)" />
                <circle r="5" fill="hsl(var(--primary))" />
              </g>

              {/* Animated Rider Marker */}
              {orderStatus !== 'arrived' && orderStatus !== 'confirmed' && (
                <g transform={`translate(${driverX}, ${driverY})`} className="rider-marker">
                  <circle r="16" fill="hsl(var(--primary))" className="pulse-ring" />
                  <circle r="12" fill="hsl(var(--primary))" />
                  <g transform="translate(-8, -8) scale(0.65)" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M5.5 17.5L2 21h5.5l.5-1.5M7 11.5L4 14M17 11.5l3 2.5m-5.5 5.5l3.5 1.5H22l-.5-1.5" />
                    <circle cx="12" cy="5" r="2.5" />
                    <path d="M8 12c.5-1.5 2-2.5 4-2.5s3.5 1 4 2.5l-2.5 5H10.5z" />
                  </g>
                </g>
              )}
            </svg>

            {/* Labels overlay */}
            <div className="map-label restaurant-label" style={{ left: '16%', top: '15%' }}>
              <span>{activeRestaurant?.name || 'Restaurant'}</span>
            </div>
            
            <div className="map-label user-label" style={{ right: '12%', bottom: '15%' }}>
              <span>You (Delivery Address)</span>
            </div>
          </div>

          {/* Rider Profile Card */}
          {orderStatus !== 'confirmed' && (
            <div className="rider-profile-card glass">
              <div className="rider-avatar">
                <Bike size={24} />
              </div>
              <div className="rider-details">
                <h4>Ramesh Kumar</h4>
                <p>Delivery Partner • Honda Activa • ★ 4.9</p>
              </div>
              <button className="call-rider-btn" aria-label="Call delivery partner">
                <Phone size={18} fill="currentColor" />
              </button>
            </div>
          )}

          {/* Receipt detail snapshot */}
          <div className="address-snapshot">
            <div className="snapshot-item">
              <MapPin size={16} />
              <div>
                <h5>Delivering to</h5>
                <p>{deliveryAddress.street}, {deliveryAddress.city}</p>
              </div>
            </div>
          </div>

          <button className="back-home-btn glow-btn" onClick={handleHomeClick}>
            <span>Back to Homepage</span>
            <ArrowRight size={18} />
          </button>
        </section>

      </div>
    </main>
  );
}
