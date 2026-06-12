import React from 'react';
import { useApp } from '../context/AppContext';
import { Utensils, Pizza, Flame, Soup, Leaf, Cake, CupSoda } from 'lucide-react';
import './CategoryFilters.css';

const CATEGORIES = [
  { id: 'All', name: 'All Cuisines', icon: Utensils },
  { id: 'Burgers', name: 'Burgers', icon: Flame },
  { id: 'Pizza', name: 'Pizza', icon: Pizza },
  { id: 'Asian', name: 'Asian', icon: Soup },
  { id: 'Healthy', name: 'Healthy', icon: Leaf },
  { id: 'Desserts', name: 'Desserts', icon: Cake },
  { id: 'Indian', name: 'Indian', icon: Flame }
];

export default function CategoryFilters() {
  const { selectedCategory, setSelectedCategory } = useApp();

  return (
    <div className="categories-wrapper">
      <h2 className="sr-only">Food Categories</h2>
      <div className="categories-container">
        {CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isActive = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              className={`category-card ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
              aria-pressed={isActive}
            >
              <div className="category-icon-wrapper">
                <Icon size={20} />
              </div>
              <span className="category-name">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
