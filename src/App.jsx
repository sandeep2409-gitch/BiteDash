import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import CartOverlay from './components/CartOverlay';
import Dashboard from './views/Dashboard';
import RestaurantDetail from './views/RestaurantDetail';
import Checkout from './views/Checkout';
import OrderStatus from './views/OrderStatus';
import { ShoppingBag } from 'lucide-react';
import './App.css'; // Simple shell style

function AppContent() {
  const { activeView } = useApp();

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'restaurant-detail':
        return <RestaurantDetail />;
      case 'checkout':
        return <Checkout />;
      case 'order-status':
        return <OrderStatus />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-shell">
      {/* Navigation bar */}
      <Header />

      {/* Main Screen Content */}
      <div className="app-main">
        {renderActiveView()}
      </div>

      {/* Slide-out Cart Sidebar */}
      <CartOverlay />

      {/* Footer Branding */}
      <footer className="main-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <ShoppingBag size={20} />
            </div>
            <h3>BiteDash</h3>
          </div>
          <p className="footer-tagline">Satisfying your cravings, one bite at a time.</p>
          
          <div className="footer-socials">
            <a href="#facebook" aria-label="Follow us on Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#twitter" aria-label="Follow us on Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="#instagram" aria-label="Follow us on Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
        
        <hr className="footer-hr" />
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} BiteDash Inc. All rights reserved.</p>
          <div className="footer-links">
            <a href="#terms">Terms of Service</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#contact">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
