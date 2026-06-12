import React from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Search, Moon, Sun, MapPin, ChevronDown } from 'lucide-react';
import './Header.css';

export default function Header() {
  const {
    activeView,
    searchQuery,
    setSearchQuery,
    theme,
    toggleTheme,
    setIsCartOpen,
    cartItemsCount,
    navigate
  } = useApp();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (activeView !== 'dashboard') {
      navigate('dashboard');
    }
  };

  return (
    <header className="main-header glass">
      <div className="header-container">
        {/* Brand Logo */}
        <div className="header-brand" onClick={() => navigate('dashboard')}>
          <div className="logo-icon">
            <ShoppingBag size={24} color="#ffffff" />
          </div>
          <h1>BiteDash</h1>
        </div>

        {/* Location Selector */}
        <div className="header-location">
          <MapPin size={18} className="text-primary" />
          <div className="location-info">
            <span className="location-label">Deliver to</span>
            <span className="location-value">Home - Indiranagar, Bangalore</span>
          </div>
          <ChevronDown size={14} className="location-arrow" />
        </div>

        {/* Dynamic Search Bar */}
        <div className="header-search">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search for restaurants, dishes..."
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search food items and restaurants"
          />
        </div>

        {/* Action Controls */}
        <div className="header-actions">
          {/* Theme Toggler */}
          <button
            className="action-btn theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Cart Icon Bag */}
          <button
            className="action-btn cart-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
          >
            <ShoppingBag size={20} />
            {cartItemsCount > 0 && (
              <span className="cart-badge" key={cartItemsCount}>
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
