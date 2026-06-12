import React from 'react';
import { useApp } from '../context/AppContext';
import CategoryFilters from '../components/CategoryFilters';
import RestaurantCard from '../components/RestaurantCard';
import { Search, Flame, Award, ShieldCheck, ArrowUpDown } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const {
    restaurants,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    vegetarianOnly,
    setVegetarianOnly,
    sortBy,
    setSortBy
  } = useApp();

  // Filter restaurants logic
  const filteredRestaurants = restaurants
    .filter((restaurant) => {
      // 1. Filter by Search Query
      const matchesSearch = 
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        restaurant.menu.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Filter by Category
      const matchesCategory = 
        selectedCategory === 'All' || 
        restaurant.tags.includes(selectedCategory) ||
        restaurant.cuisine.includes(selectedCategory);

      // 3. Filter by Vegetarian status (at least one menu item is veg)
      const matchesVeg = 
        !vegetarianOnly || 
        restaurant.menu.some(item => item.isVeg);

      return matchesSearch && matchesCategory && matchesVeg;
    })
    .sort((a, b) => {
      // Sort logic
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'time') {
        const timeA = parseInt(a.deliveryTime.split('-')[0]);
        const timeB = parseInt(b.deliveryTime.split('-')[0]);
        return timeA - timeB;
      }
      if (sortBy === 'distance') {
        const distA = parseFloat(a.distance.split(' ')[0]);
        const distB = parseFloat(b.distance.split(' ')[0]);
        return distA - distB;
      }
      // Default: featured first, then standard order
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

  return (
    <main className="dashboard-view animate-fade-in">
      {/* Hero promo Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="promo-badge-mini">
            <Flame size={14} fill="currentColor" />
            <span>50% OFF FIRST ORDER</span>
          </div>
          <h1>Delectable meals delivered directly to your doorstep.</h1>
          <p>Order from the best local restaurants and experience lightning-fast delivery.</p>
          
          <div className="hero-search-wrapper">
            <Search size={20} className="hero-search-icon" />
            <input 
              type="text" 
              placeholder="What are you craving today?" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Craving search input"
            />
            <button className="glow-btn hero-search-btn">Search</button>
          </div>
        </div>
        
        <div className="hero-graphic">
          <div className="glowing-circle"></div>
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80" 
            alt="Delicious food display" 
            className="hero-image"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="dashboard-section">
        <h2 className="section-title">Explore Cuisines</h2>
        <CategoryFilters />
      </section>

      {/* Filter and Sort bar */}
      <section className="filter-sort-bar glass">
        <div className="bar-left">
          <label className="veg-toggle-label">
            <input 
              type="checkbox" 
              checked={vegetarianOnly}
              onChange={(e) => setVegetarianOnly(e.target.checked)}
            />
            <span className="checkbox-custom"></span>
            <span className="label-text">Veg Only</span>
          </label>
        </div>

        <div className="bar-right">
          <div className="sort-wrapper">
            <ArrowUpDown size={16} className="sort-icon" />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort restaurants by"
            >
              <option value="popular">Popularity</option>
              <option value="rating">Top Rated</option>
              <option value="time">Delivery Speed</option>
              <option value="distance">Nearest</option>
            </select>
          </div>
        </div>
      </section>

      {/* Restaurants List */}
      <section className="dashboard-section">
        <div className="section-header">
          <h2 className="section-title">
            {selectedCategory === 'All' ? 'Popular Restaurants' : `${selectedCategory} Restaurants`}
          </h2>
          <span className="results-count">
            {filteredRestaurants.length} places near you
          </span>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="no-results glass-card">
            <Search size={48} className="no-results-icon" />
            <h3>No restaurants found</h3>
            <p>We couldn't find any restaurants matching your search. Try resetting your filters.</p>
            <button 
              className="glow-btn"
              onClick={() => {
                setSearchQuery('');
                setVegetarianOnly(false);
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="restaurants-grid responsive-grid">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>

      {/* App Features Banner */}
      <section className="features-banner glass-card">
        <div className="feature-item">
          <div className="feature-icon bg-orange">
            <Flame size={24} />
          </div>
          <h4>Hot Delivery</h4>
          <p>Freshly packed thermal bags keep food hot and steaming.</p>
        </div>
        <div className="feature-divider"></div>
        <div className="feature-item">
          <div className="feature-icon bg-green">
            <ShieldCheck size={24} />
          </div>
          <h4>Hygiene Safe</h4>
          <p>Certified kitchen partners adhering to top sanitisation guidelines.</p>
        </div>
        <div className="feature-divider"></div>
        <div className="feature-item">
          <div className="feature-icon bg-blue">
            <Award size={24} />
          </div>
          <h4>Top Chefs</h4>
          <p>Handpicked gourmet menus curated by award-winning culinary masterminds.</p>
        </div>
      </section>
    </main>
  );
}
