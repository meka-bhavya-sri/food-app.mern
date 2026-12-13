
import React from 'react';
import './Aboutus.css';

function Aboutus() {

  const features = [
    {
      icon: '🥗',
      title: 'Fresh Ingredients',
      desc: 'We use fresh and quality ingredients to prepare delicious meals every day.'
    },
    {
      icon: '🚀',
      title: 'Fast Delivery',
      desc: 'Our delivery service ensures your favourite food reaches you on time.'
    },
    {
      icon: '👨‍🍳',
      title: 'Expert Chefs',
      desc: 'Our talented chefs prepare every dish with passion, care and creativity.'
    },
    {
      icon: '❤️',
      title: 'Made With Love',
      desc: 'Every meal is prepared with love to give you a memorable food experience.'
    },
    {
      icon: '💰',
      title: 'Affordable Prices',
      desc: 'Enjoy delicious restaurant-quality food at reasonable prices.'
    },
    {
      icon: '⭐',
      title: 'Best Quality',
      desc: 'We focus on taste, hygiene and customer satisfaction in every order.'
    }
  ];

  const stats = [
    { number: '1K+', label: 'Happy Customers' },
    { number: '4K+', label: 'Dishes Served' },
    { number: '17', label: 'Branches' },
    { number: '4.9 ⭐', label: 'Customer Rating' }
  ];

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">WELCOME TO FOODIE</span>

          <h1>
            Good Food Brings <br />
            <span>People Together!</span>
          </h1>

          <p>
            At Foodie, we believe that great food creates
            great memories. Our mission is to bring delicious,
            fresh and quality food directly to your doorstep.
          </p>

          <a href="#our-story" className="about-btn">
            Discover Our Story ↓
          </a>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
            alt="Delicious food"
          />

          <div className="about-floating">
            <span>❤️</span>
            <div>
              <h4>Made With Love</h4>
              <p>Freshness in every bite</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story" id="our-story">

        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800"
            alt="Food preparation"
          />
        </div>

        <div className="story-content">
          <span className="about-subtitle">OUR STORY</span>

          <h2>
            We Make Delicious Food
            <span> Easy For Everyone</span>
          </h2>

          <p>
            Foodie started with a simple idea: everyone deserves
            access to delicious and quality food without any hassle.
          </p>

          <p>
            We created a platform where food lovers can explore
            different cuisines, discover their favourite dishes
            and order food from the comfort of their homes.
          </p>

          <p>
            From traditional Indian dishes to modern fast food,
            we bring a variety of flavours together in one place.
          </p>

          <div className="story-points">
            <span>✔ Fresh and Quality Food</span>
            <span>✔ Easy Online Ordering</span>
            <span>✔ Customer Satisfaction</span>
          </div>
        </div>

      </section>

      {/* Statistics */}
      <section className="about-stats">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To make food ordering simple, convenient and enjoyable
            by providing delicious meals, quality service and a
            smooth experience for every customer.
          </p>
        </div>

        <div className="mission-card vision-card">
          <div className="mission-icon">🌟</div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted food delivery platform that brings
            people closer through great food, variety, innovation
            and outstanding customer experiences.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">

        <div className="why-heading">
          <span className="about-subtitle">WHY FOODIE?</span>
          <h2>Why Choose Us?</h2>
          <p>
            We are committed to making every food experience
            special, convenient and memorable.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>

      </section>

      {/* Food Experience */}
      <section className="about-banner">
        <div>
          <span>YOUR HAPPINESS, OUR PRIORITY</span>
          <h2>Good Food. Great Mood. ❤️</h2>
        </div>

        <div className="banner-food">
          🍕 🍔 🍜 🍰
        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2>Food<span>ie.</span></h2>
        <p>Bringing happiness to your plate, one meal at a time.</p>

        <div className="footer-social">
          <span>Instagram</span>
          <span>Facebook</span>
          <span>Twitter</span>
        </div>

        <div className="footer-line"></div>

        <p>© 2026 Foodie. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Aboutus;
