
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from './CartSlice';
import './Veg.css';

const foods = [
  { id: 1, name: 'Veg Biryani', price: 180, rating: 4.8, category: 'Rice', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
  { id: 2, name: 'Paneer Butter Masala', price: 220, rating: 4.9, category: 'Curry', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 3, name: 'Masala Dosa', price: 90, rating: 4.7, category: 'South Indian', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500' },
  { id: 4, name: 'Veg Fried Rice', price: 150, rating: 4.5, category: 'Rice', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
  { id: 5, name: 'Chole Bhature', price: 130, rating: 4.8, category: 'North Indian', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' },
  { id: 6, name: 'Paneer Tikka', price: 190, rating: 4.7, category: 'Starter', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500' },
  { id: 7, name: 'Idli Sambar', price: 70, rating: 4.6, category: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500' },
  { id: 8, name: 'Veg Pizza', price: 250, rating: 4.8, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500' },
  { id: 9, name: 'Veg Burger', price: 120, rating: 4.4, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500' },
  { id: 10, name: 'Pav Bhaji', price: 110, rating: 4.7, category: 'Street Food', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
  { id: 11, name: 'Dal Makhani', price: 170, rating: 4.8, category: 'Curry', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' },
  { id: 12, name: 'Veg Momos', price: 160, rating: 4.5, category: 'Starter', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500' },
  { id: 13, name: 'Hakka Noodles', price: 140, rating: 4.6, category: 'Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500' },
  { id: 14, name: 'Aloo Paratha', price: 80, rating: 4.5, category: 'North Indian', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500' },
  { id: 15, name: 'Veg Manchurian', price: 130, rating: 4.6, category: 'Chinese', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 16, name: 'Mushroom Masala', price: 190, rating: 4.7, category: 'Curry', image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=500' },
  { id: 17, name: 'Puri Masala', price: 85, rating: 4.5, category: 'Breakfast', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' },
  { id: 18, name: 'Veg Sandwich', price: 100, rating: 4.4, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500' },
  { id: 19, name: 'Palak Paneer', price: 270, rating: 4.8, category: 'Curry', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 20, name: 'Gobi Manchurian', price: 140, rating: 4.6, category: 'Starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' }
];

function Veg() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);

  const [search, setSearch] = useState('');

  const addFood = (food) => {
    dispatch(addToCart(food));
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="veg-page">

      {/* Header */}
      <header className="veg-header">
        <div>
          <span className="veg-tag">FRESH & DELICIOUS</span>
          <h1>Vegetarian Delights 🥗</h1>
          <p>Explore our delicious collection of vegetarian favourites.</p>
        </div>

        <Link to="/cart" className="cart-count">
          🛒 Cart <span>{totalItems}</span>
        </Link>
      </header>

      {/* Search Bar */}
      <div className="veg-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search your favourite veg food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            className="veg-clear-search"
            onClick={() => setSearch('')}
            type="button"
          >
            ✕
          </button>
        )}
      </div>

      {/* Food Grid */}
      <div className="veg-grid">

        {filteredFoods.map((food) => (
          <div className="food-card" key={food.id}>

            <div className="food-image">
              <img src={food.image} alt={food.name} />

              <span className="food-category">
                {food.category}
              </span>
            </div>

            <div className="food-info">

              <div className="food-title">
                <h3>{food.name}</h3>

                <span className="rating">
                  ⭐ {food.rating}
                </span>
              </div>

              <p>Freshly prepared with delicious ingredients.</p>

              <div className="food-bottom">
                <h3>₹{food.price}</h3>

                <button onClick={() => addFood(food)}>
                  + Add
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* No Search Results */}
      {filteredFoods.length === 0 && (
        <div className="veg-no-results">
          <h3>😕 No food found!</h3>
          <p>Try searching with another food name.</p>
        </div>
      )}

    </div>
  );
}

export default Veg;
