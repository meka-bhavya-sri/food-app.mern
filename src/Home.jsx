
import React from "react";
import "./Home.css";

function Home() {

  // Displays the complete Home page
  return (

    <div className="hm-page">

      {/* HERO SECTION */}
      <section className="hm-hero">

        <div className="hm-hero-overlay"></div>

        {/* Displays the main welcome message */}
        <div className="hm-hero-content">

          <span className="hm-hero-label">
            YOUR DAILY FRESH MARKET
          </span>

          <h1>
            Fresh Food.
            <br />
            Healthy Life.
          </h1>

          <p>
            Discover farm-fresh vegetables and quality
            non-veg products. Everything you need,
            delivered right to your doorstep.
          </p>

          {/* Displays the main benefits of shopping with Fresh Mart */}
          <div className="hm-trust">
            <span>✓ Fresh Products</span>
            <span>✓ Quality Assured</span>
            <span>✓ Easy Shopping</span>
          </div>

        </div>
      </section>

      {/* EASY SHOPPING SECTION */}
      <section className="hm-easy-section">

        <div className="hm-easy-content">

          <span className="hm-easy-label">
            WHY SHOP WITH US?
          </span>

          <h2>Easy Shopping</h2>

          <p>
            Enjoy a simple and convenient shopping experience
            with FreshMart.
          </p>

          <div className="hm-easy-features">

            <div className="hm-easy-card">
              <div className="hm-easy-icon">🛍️</div>
              <h3>Easy Ordering</h3>
              <p>Shop your favourite products easily.</p>
            </div>

            <div className="hm-easy-card">
              <div className="hm-easy-icon">🥬</div>
              <h3>Fresh Products</h3>
              <p>Choose fresh and quality products.</p>
            </div>

            <div className="hm-easy-card">
              <div className="hm-easy-icon">💚</div>
              <h3>Quick Shopping</h3>
              <p>Save time with convenient shopping.</p>
            </div>

          </div>

          {/* CONTACT DETAILS */}
          <div className="hm-contact-info">

            <span className="hm-contact-label">
              📞 NEED ANY HELP?
            </span>

            <h3>Call Us</h3>

            <h2>+91 XXXXX XXXXX</h2>

            <p>We're happy to help you!</p>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;
