
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';

import {
  vegFoods,
  nonVegFoods,
  extraCategories
} from './Home';

import './FullMenu.css';

function FullMenu() {
  const dispatch = useDispatch();

  // Prepare all menu categories
  const categories = [
    {
      title: 'Veg',
      emoji: '🥗',
      foods: vegFoods
    },
    {
      title: 'Non-Veg',
      emoji: '🍗',
      foods: nonVegFoods
    },
    ...extraCategories.map((category, index) => ({
      title: category.title,
      emoji: category.emoji || '🍽️',
      foods: category.items.map((item, itemIndex) => ({
        ...item,
        id: `extra-${index}-${itemIndex}`,
        category: category.title
      }))
    }))
  ];

  const [selectedCategory, setSelectedCategory] = useState('Veg');

  const activeCategory = categories.find(
    category => category.title === selectedCategory
  );

  return (
    <div className="full-menu-page">

      {/* HEADER */}
      <header className="full-menu-header">
        <Link to="/home" className="full-menu-brand">
          FOODORA
        </Link>

        <Link to="/home" className="back-home-link">
          ← Back to Home
        </Link>
      </header>

      {/* PAGE TITLE */}
      <section className="full-menu-hero">
        <span>DISCOVER EVERY FLAVOUR</span>
        <h1>Our Delicious Menu</h1>
        <p>
          Choose your favourite category and explore
          something delicious.
        </p>
      </section>

      {/* MENU LAYOUT */}
      <main className="menu-layout">

        {/* LEFT CATEGORY SIDEBAR */}
        <aside className="menu-sidebar">
          <h2>Explore Menu</h2>
          <p className="sidebar-subtitle">Choose a category</p>

          <div className="category-list">
            {categories.map(category => (
              <button
                key={category.title}
                className={`category-button ${
                  selectedCategory === category.title ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category.title)}
              >
                <span className="category-emoji">
                  {category.emoji}
                </span>

                <span className="category-name">
                  {category.title}
                </span>

                <span className="category-arrow">›</span>
              </button>
            ))}
          </div>
        </aside>

        {/* RIGHT FOOD ITEMS */}
        <section className="menu-items-area">

          {activeCategory && (
            <>
              <div className="selected-category-heading">
                <div>
                  <span>FOODORA SPECIALS</span>
                  <h2>
                    {activeCategory.emoji} {activeCategory.title}
                  </h2>
                  <p>
                    Explore our delicious {activeCategory.title.toLowerCase()} collection.
                  </p>
                </div>

                <div className="selected-item-count">
                  {activeCategory.foods.length} Items
                </div>
              </div>

              <div className="menu-items-grid">
                {activeCategory.foods.map(food => (
                  <div className="menu-item-card" key={food.id}>

                    <div className="menu-item-image">
                      <img
                        src={food.image}
                        alt={food.name}
                        loading="lazy"
                      />
                    </div>

                    <div className="menu-item-details">
                      <h3>{food.name}</h3>

                      <p>
                        Freshly prepared and full of flavour.
                      </p>

                      <div className="menu-item-bottom">
                        <strong>₹{food.price}</strong>

                        <button
                          onClick={() => dispatch(addToCart(food))}
                        >
                          + Add
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </>
          )}

        </section>
      </main>

      {/* FOOTER */}
      <footer className="full-menu-footer">
        <h2>FOODORA</h2>
        <p>Good food. Good mood. Delivered with love ❤️</p>
        <Link to="/home">Return to Home</Link>
        <p>© 2026 FOODORA. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default FullMenu;
