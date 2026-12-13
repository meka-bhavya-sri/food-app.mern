
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from './CartSlice';
import './Nonveg.css';

function Nonveg() {

  const foods = [
    { id: 1, name: 'Chicken Biryani', price: 220, rating: 4.9, category: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500' },
    { id: 2, name: 'Chicken 65', price: 180, rating: 4.8, category: 'Starter', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 3, name: 'Butter Chicken', price: 250, rating: 4.9, category: 'Curry', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 4, name: 'Grilled Chicken', price: 280, rating: 4.7, category: 'Grill', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500' },
    { id: 5, name: 'Chicken Burger', price: 160, rating: 4.6, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500' },
    { id: 6, name: 'Fish Fry', price: 200, rating: 4.7, category: 'Seafood', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500' },
    { id: 7, name: 'Mutton Biryani', price: 320, rating: 4.9, category: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500' },
    { id: 8, name: 'Chicken Tikka', price: 220, rating: 4.8, category: 'Starter', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
    { id: 9, name: 'Prawn Masala', price: 290, rating: 4.7, category: 'Seafood', image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500' },
    { id: 10, name: 'Chicken Noodles', price: 170, rating: 4.5, category: 'Chinese', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500' },
    { id: 11, name: 'Egg Fried Rice', price: 130, rating: 4.5, category: 'Rice', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
    { id: 12, name: 'Chicken Momos', price: 140, rating: 4.6, category: 'Starter', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500' },
    { id: 13, name: 'Fish Biryani', price: 260, rating: 4.8, category: 'Biryani', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500' },
    { id: 14, name: 'Chicken Shawarma', price: 150, rating: 4.7, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500' },
    { id: 15, name: 'Mutton Curry', price: 300, rating: 4.8, category: 'Curry', image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' },
    { id: 16, name: 'Chicken Lollipop', price: 190, rating: 4.7, category: 'Starter', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500' },
    { id: 17, name: 'Tandoori Chicken', price: 280, rating: 4.9, category: 'Grill', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
    { id: 18, name: 'Egg Curry', price: 140, rating: 4.5, category: 'Curry', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
    { id: 19, name: 'Chicken Pizza', price: 270, rating: 4.7, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500' },
    { id: 20, name: 'Prawn Fry', price: 240, rating: 4.8, category: 'Seafood', image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500' }
  ];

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
    <div className="nonveg-page">

      {/* Header */}
      <div className="nonveg-header">
        <div>
          <span className="nonveg-tag">TASTE THE MAGIC</span>
          <h1>Non-Veg <span>Delights</span> 🍗</h1>
          <p>Explore delicious non-vegetarian dishes made with love.</p>
        </div>

        <Link to="/cart" className="nonveg-cart">
          🛒 Cart <span>{totalItems}</span>
        </Link>
      </div>

      {/* Search Bar */}
      <div className="nonveg-search">
        <span className="nonveg-search-icon">🔍</span>

        <input
          type="text"
          placeholder="Search your favourite non-veg food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            className="nonveg-clear-search"
            type="button"
            onClick={() => setSearch('')}
          >
            ✕
          </button>
        )}
      </div>

      {/* Food Cards */}
      <div className="nonveg-grid">

        {filteredFoods.map((food) => (
          <div className="nonveg-card" key={food.id}>

            <div className="nonveg-image">
              <img src={food.image} alt={food.name} />

              <span className="nonveg-category">
                {food.category}
              </span>
            </div>

            <div className="nonveg-info">

              <div className="nonveg-title-row">
                <h3>{food.name}</h3>

                <span className="nonveg-rating">
                  ⭐ {food.rating}
                </span>
              </div>

              <p>Fresh ingredients with delicious flavours.</p>

              <div className="nonveg-bottom">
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
        <div className="no-food">
          <h2>🍽️ No food found!</h2>
          <p>Try searching with another dish.</p>
        </div>
      )}

    </div>
  );
}

export default Nonveg;
