
import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import './Home.css';

// VEG MENU
export const vegFoods = [
  { id: 'veg-1', name: 'Veg Biryani', price: 180, category: 'Rice', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
  { id: 'veg-2', name: 'Paneer Butter Masala', price: 220, category: 'Curry', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 'veg-3', name: 'Masala Dosa', price: 90, category: 'South Indian', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500' },
  { id: 'veg-4', name: 'Veg Fried Rice', price: 150, category: 'Rice', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
  { id: 'veg-5', name: 'Chole Bhature', price: 130, category: 'North Indian', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' },
  { id: 'veg-6', name: 'Paneer Tikka', price: 190, category: 'Starter', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500' },
  { id: 'veg-7', name: 'Idli Sambar', price: 70, category: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500' },
  { id: 'veg-8', name: 'Veg Pizza', price: 250, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500' },
  { id: 'veg-9', name: 'Veg Burger', price: 120, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500' },
  { id: 'veg-10', name: 'Pav Bhaji', price: 110, category: 'Street Food', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
  { id: 'veg-11', name: 'Dal Makhani', price: 170, category: 'Curry', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' },
  { id: 'veg-12', name: 'Veg Momos', price: 160, category: 'Starter', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500' },
  { id: 'veg-13', name: 'Hakka Noodles', price: 140, category: 'Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500' },
  { id: 'veg-14', name: 'Aloo Paratha', price: 80, category: 'North Indian', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500' },
  { id: 'veg-15', name: 'Veg Manchurian', price: 130, category: 'Chinese', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 'veg-16', name: 'Mushroom Masala', price: 190, category: 'Curry', image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=500' },
  { id: 'veg-17', name: 'Puri Masala', price: 85, category: 'Breakfast', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' },
  { id: 'veg-18', name: 'Veg Sandwich', price: 100, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500' },
  { id: 'veg-19', name: 'Palak Paneer', price: 270, category: 'Curry', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 'veg-20', name: 'Gobi Manchurian', price: 140, category: 'Starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' }
];

// NON-VEG MENU
export const nonVegFoods = [
  { id: 'nonveg-1', name: 'Chicken Biryani', price: 220, category: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500' },
  { id: 'nonveg-2', name: 'Chicken 65', price: 180, category: 'Starter', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 'nonveg-3', name: 'Butter Chicken', price: 250, category: 'Curry', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 'nonveg-4', name: 'Grilled Chicken', price: 280, category: 'Grill', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500' },
  { id: 'nonveg-5', name: 'Chicken Burger', price: 160, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500' },
  { id: 'nonveg-6', name: 'Fish Fry', price: 200, category: 'Seafood', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500' },
  { id: 'nonveg-7', name: 'Mutton Biryani', price: 320, category: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500' },
  { id: 'nonveg-8', name: 'Chicken Tikka', price: 220, category: 'Starter', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
  { id: 'nonveg-9', name: 'Prawn Masala', price: 290, category: 'Seafood', image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500' },
  { id: 'nonveg-10', name: 'Chicken Noodles', price: 170, category: 'Chinese', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500' },
  { id: 'nonveg-11', name: 'Egg Fried Rice', price: 130, category: 'Rice', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
  { id: 'nonveg-12', name: 'Chicken Momos', price: 140, category: 'Starter', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500' },
  { id: 'nonveg-13', name: 'Fish Biryani', price: 260, category: 'Biryani', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500' },
  { id: 'nonveg-14', name: 'Chicken Shawarma', price: 150, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500' },
  { id: 'nonveg-15', name: 'Mutton Curry', price: 300, category: 'Curry', image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' },
  { id: 'nonveg-16', name: 'Chicken Lollipop', price: 190, category: 'Starter', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500' },
  { id: 'nonveg-17', name: 'Tandoori Chicken', price: 280, category: 'Grill', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
  { id: 'nonveg-18', name: 'Egg Curry', price: 140, category: 'Curry', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 'nonveg-19', name: 'Chicken Pizza', price: 270, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500' },
  { id: 'nonveg-20', name: 'Prawn Fry', price: 240, category: 'Seafood', image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500' }
];

// EXTRA MENU CATEGORIES
export const extraCategories = [
  {
    title: 'Milkshakes',
    emoji: '🥛',
    items: [
      { name: 'Chocolate Milkshake', price: 120, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500' },
      { name: 'Strawberry Milkshake', price: 120, image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500' },
      { name: 'Vanilla Milkshake', price: 100, image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500' },
      { name: 'Oreo Milkshake', price: 140, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500' },
      { name: 'Mango Milkshake', price: 130, image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500' }
    ]
  },
  {
    title: 'Thickshakes',
    emoji: '🍫',
    items: [
      { name: 'Oreo Thickshake', price: 160, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500' },
      { name: 'KitKat Thickshake', price: 170, image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500' },
      { name: 'Brownie Thickshake', price: 180, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500' },
      { name: 'Chocolate Fudge Shake', price: 170, image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500' },
      { name: 'Cold Coffee Thickshake', price: 150, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500' }
    ]
  },
  {
    title: 'Cakes',
    emoji: '🎂',
    items: [
      { name: 'Chocolate Truffle Cake', price: 450, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
      { name: 'Black Forest Cake', price: 400, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
      { name: 'Red Velvet Cake', price: 480, image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500' },
      { name: 'Vanilla Cake', price: 350, image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=500' },
      { name: 'Butterscotch Cake', price: 420, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500' }
    ]
  },
  {
    title: 'Pastries',
    emoji: '🥐',
    items: [
      { name: 'Chocolate Pastry', price: 90, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500' },
      { name: 'Red Velvet Pastry', price: 100, image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500' },
      { name: 'Black Forest Pastry', price: 90, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
      { name: 'Pineapple Pastry', price: 85, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500' },
      { name: 'Butterscotch Pastry', price: 95, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500' }
    ]
  },
  {
    title: 'Desserts',
    emoji: '🍮',
    items: [
      { name: 'Chocolate Brownie', price: 130, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
      { name: 'Gulab Jamun', price: 80, image: 'https://images.unsplash.com/photo-1666190092159-4b8c6b8f8e5d?w=500' },
      { name: 'Rasmalai', price: 100, image: 'https://images.unsplash.com/photo-1601303516534-9b6e8b4e8a9e?w=500' },
      { name: 'Chocolate Mousse', price: 140, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500' },
      { name: 'Caramel Pudding', price: 120, image: 'https://images.unsplash.com/photo-1551024506-0dbc7b8cba3b?w=500' }
    ]
  },
  {
    title: 'Ice Creams',
    emoji: '🍨',
    items: [
      { name: 'Vanilla Ice Cream', price: 70, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' },
      { name: 'Chocolate Ice Cream', price: 90, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' },
      { name: 'Strawberry Ice Cream', price: 90, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500' },
      { name: 'Butterscotch Ice Cream', price: 100, image: 'https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500' },
      { name: 'Chocolate Sundae', price: 150, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' }
    ]
  },
  {
    title: 'Beverages',
    emoji: '🥤',
    items: [
      { name: 'Fresh Lime Soda', price: 60, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500' },
      { name: 'Cold Coffee', price: 100, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500' },
      { name: 'Fresh Orange Juice', price: 90, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500' },
      { name: 'Mojito', price: 110, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500' },
      { name: 'Iced Tea', price: 80, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500' }
    ]
  },
  {
    title: 'Starters',
    emoji: '🍟',
    items: [
      { name: 'French Fries', price: 100, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500' },
      { name: 'Cheese Balls', price: 140, image: 'https://images.unsplash.com/photo-1548340748-6d2b7d7da280?w=500' },
      { name: 'Garlic Bread', price: 120, image: 'https://images.unsplash.com/photo-1619531040576-f9416740661b?w=500' },
      { name: 'Peri Peri Fries', price: 120, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500' },
      { name: 'Crispy Corn', price: 130, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500' }
    ]
  }
];

// FOOD CARD
function FoodCard({ food, dispatch, showActions = true }) {
  return (
    <div className="home-food-card">
      <div className="home-food-image">
        <img src={food.image} alt={food.name} loading="lazy" />
        <span>{food.category || 'FOODORA SPECIAL'}</span>
      </div>

      <div className="home-food-info">
        <h3>{food.name}</h3>
        <p>Freshly prepared and full of flavour.</p>

        {showActions && (
          <div className="home-food-bottom">
            <strong>₹{food.price}</strong>
            <button onClick={() => dispatch(addToCart(food))}>
              + Add
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// FOOD SECTION
function FoodSection({ title, subtitle, foods, dispatch, id }) {
  return (
    <section className="home-menu-section" id={id}>
      <div className="home-section-heading">
        <div>
          <span>{subtitle}</span>
          <h2>{title}</h2>
        </div>
        <span className="home-item-count">{foods.length} Items</span>
      </div>

      <div className="home-food-grid">
        {foods.map(food => (
          <FoodCard key={food.id} food={food} dispatch={dispatch} />
        ))}
      </div>
    </section>
  );
}

// HOME PAGE
function Home() {
  const dispatch = useDispatch();

  const chefsFavourites = [
    vegFoods.find(food => food.name === 'Paneer Butter Masala'),
    vegFoods.find(food => food.name === 'Chole Bhature'),
    nonVegFoods.find(food => food.name === 'Chicken Biryani'),
    nonVegFoods.find(food => food.name === 'Tandoori Chicken')
  ].filter(Boolean);

  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">✨ WELCOME TO FOODORA</span>

          <h1>
            Good Food. <br />
            Great <span>Moments.</span>
          </h1>

          <p>
            From delicious Indian favourites to irresistible desserts,
            discover a world of flavours made fresh and served with love.
          </p>
        </div>

        <div className="hero-image">
          <img
            src="/foodora-food.png"
            alt="A delicious selection of FOODORA dishes"
          />

          <div className="floating-card">
            <span>🍽️</span>
            <div>
              <h4>Fresh & Tasty</h4>
              <p>Made with love</p>
            </div>
          </div>
        </div>
      </section>

      {/* RESTAURANT FEATURES */}
      <section className="restaurant-features">
        <div className="feature-card">
          <span>🥬</span>
          <div>
            <h3>Fresh Ingredients</h3>
            <p>Freshness in every bite</p>
          </div>
        </div>

        <div className="feature-card">
          <span>🍽️</span>
          <div>
            <h3>Multi-Cuisine Menu</h3>
            <p>Flavours from every corner</p>
          </div>
        </div>

        <div className="feature-card">
          <span>🕯️</span>
          <div>
            <h3>Cozy Ambience</h3>
            <p>A place to enjoy and relax</p>
          </div>
        </div>
      </section>

      {/* CHEF'S FAVOURITES */}
      <section className="chef-section">
        <div className="home-section-heading">
          <div>
            <span>HANDPICKED BY OUR CHEFS</span>
            <h2>Chef's Favourites</h2>
            <p>Our most-loved dishes, prepared just for you.</p>
          </div>
        </div>

        <div className="home-food-grid chef-grid">
          {chefsFavourites.map(food => (
            <FoodCard
              key={food.id}
              food={food}
              dispatch={dispatch}
              showActions={false}
            />
          ))}
        </div>
      </section>

      {/* VIEW FULL MENU */}
      <section className="full-menu-banner">
        <div>
          <span>YOUR NEXT FAVOURITE IS WAITING</span>
          <h2>Explore Our Delicious Menu</h2>
          <p>
            From satisfying meals to sweet treats,
            there is something for everyone.
          </p>
        </div>

        <Link to="/full-menu" className="full-menu-button">
          View Full Menu →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2>FOODORA</h2>
        <p>Good food. Good mood. Delivered with love ❤️</p>

        <div className="footer-links">
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/aboutus">About Us</Link>
        </div>

        <p>© 2026 FOODORA. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
