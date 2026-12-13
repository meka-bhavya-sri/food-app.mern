
import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

function Landing() {
  return (
    <div className="landing-page">

      {/* Navigation Bar */}
      <nav className="landing-navbar">

        <Link to="/" className="landing-logo">
          ✦ FOODORA
          <span>GOOD FOOD, GOOD MOOD</span>
        </Link>

        <div className="landing-links">
          <Link to="/home">⌂ Home</Link>
          <Link to="/veg">❀ Veg</Link>
          <Link to="/nonveg">♨ Non-Veg</Link>
          <Link to="/aboutus">✧ About Us</Link>

          <Link to="/cart" className="cart-link">
            🛒 Cart
          </Link>
        </div>

      </nav>

      {/* Welcome Section */}
      <section className="landing-hero">

        <div className="landing-content">

          <span className="landing-tag">
            ✨ WELCOME TO FOODORA
          </span>

          <h1>
            A World of <span>Delicious</span> Choices
          </h1>

          <p>
            Discover amazing flavours, delicious meals
            and unforgettable food experiences.
            Your favourite food is just one click away.
          </p>

          <div className="landing-buttons">

            <Link to="/home" className="explore-btn">
              Order Now →
            </Link>

            <Link to="/book-table" className="explore-btn">
              Book a Table →
            </Link>

          </div>

        </div>

        {/* FOODORA Food Image */}
        <div className="landing-image">
          <img
            src="/foodora-food.png"
            alt="Chicken biryani, paneer curry, cheesecake, fries, wrap and drink"
          />
        </div>

      </section>

      {/* Social Media and Customer Contact */}
      <section className="landing-contact">

        <div className="social-area">
          <h3>Follow Our Food Journey</h3>
          <p>Stay connected with FOODORA!</p>

          <div className="social-links">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="instagram-link"
            >
              ◎ Instagram
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="twitter-link"
            >
              𝕏 Twitter
            </a>

          </div>
        </div>

        <div className="contact-area">

          <span className="contact-icon">☎</span>

          <div>
            <h3>Customer Support</h3>
            <p>We're always happy to help!</p>
            <strong>+91 XXXXX XXXXX</strong>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>© 2026 FOODORA. Made with ❤️ for food lovers.</p>
      </footer>

    </div>
  );
}

export default Landing;
