import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <span className="about-label">WELCOME TO OUR WORLD</span>

        <h1>
          Shopping Made <span>Smarter.</span>
        </h1>

        <p>
          Welcome to My Marketplace — a smarter way to shop.
          We bring convenience, quality and trust together
          to create a better shopping experience.
        </p>

        <a href="#our-story" className="about-button">
          Discover Our Story →
        </a>
      </section>

      {/* Our Story */}
      <section className="about-story" id="our-story">
        <div className="story-content">
          <span className="section-tag">OUR STORY</span>
          <h2>More Than Just An Online Marketplace</h2>

          <p>
            My Marketplace was created with one simple idea:
            shopping should be easy, reliable and enjoyable.
          </p>

          <p>
            We aim to bring different product categories
            together in one convenient digital destination,
            helping customers discover products and make
            confident shopping decisions.
          </p>
        </div>

        <div className="story-visual">
          <div className="story-icon">🛍️</div>
          <h3>A Smarter Way to Shop</h3>
          <p>Discover. Compare. Choose. Enjoy.</p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose">
        <div className="purpose-heading">
          <span className="section-tag">OUR PURPOSE</span>
          <h2>What Drives Us?</h2>
          <p>Our values shape every shopping experience.</p>
        </div>

        <div className="purpose-cards">
          <div className="purpose-card">
            <div className="purpose-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To make online shopping convenient and
              accessible by bringing products and
              customers together in one place.
            </p>
          </div>

          <div className="purpose-card">
            <div className="purpose-icon">🚀</div>
            <h3>Our Vision</h3>
            <p>
              To build a trusted digital marketplace
              where technology and customer experience
              make shopping smarter.
            </p>
          </div>

          <div className="purpose-card">
            <div className="purpose-icon">🤝</div>
            <h3>Our Values</h3>
            <p>
              Trust, transparency, simplicity and
              continuous improvement are at the heart
              of everything we aim to build.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <span className="section-tag">WHY MY MARKETPLACE?</span>
        <h2>Designed Around Your Experience</h2>

        <div className="why-grid">
          <div>
            <span>🔎</span>
            <h3>Easy Discovery</h3>
            <p>Find products through convenient browsing and search.</p>
          </div>

          <div>
            <span>📦</span>
            <h3>Multiple Categories</h3>
            <p>Explore different products in one marketplace.</p>
          </div>

          <div>
            <span>💡</span>
            <h3>Simple Experience</h3>
            <p>Enjoy a straightforward and user-friendly interface.</p>
          </div>

          <div>
            <span>🌱</span>
            <h3>Continuous Growth</h3>
            <p>We aim to improve through technology and innovation.</p>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="about-closing">
        <h2>Your Shopping Journey Starts Here.</h2>
        <p>
          Discover a better way to explore products.
          Welcome to My Marketplace.
        </p>

        <a href="/" className="about-button closing-button">
          Explore Marketplace →
        </a>
      </section>

    </div>
  );
};

export default About;