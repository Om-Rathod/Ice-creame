import React from 'react'
import heroImg from './assets/hero.png'
import mintImg from './assets/mint.png'
import strawberryImg from './assets/strawberry.png'
import vanillaImg from './assets/vanilla.png'
import './index.css'

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav>
        <a href="#" className="logo">Frosty Delights</a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#flavors">Flavors</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="cta-button" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
          Order Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Happiness in Every Scoop!</h1>
          <p>
            Experience the magic of handcrafted, artisanal ice cream made with 
            the freshest organic ingredients and a dash of love. 
            Treat yourself to a world of flavors today!
          </p>
          <div className="hero-buttons">
            <button className="cta-button">Explore Flavors</button>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImg} alt="Delicious Ice Cream Sundae" />
        </div>
      </section>

      {/* Flavors Section */}
      <section className="flavors" id="flavors">
        <h2 className="section-title">Our Signature Flavors</h2>
        <div className="flavor-grid">
          <div className="flavor-card">
            <img src={vanillaImg} alt="Creamy Vanilla" />
            <h3>Classic Vanilla</h3>
            <p>Pure Madagascar vanilla bean goodness.</p>
          </div>
          <div className="flavor-card">
            <img src={strawberryImg} alt="Strawberry Delight" />
            <h3>Strawberry Delight</h3>
            <p>Fresh hand-picked strawberries in every bite.</p>
          </div>
          <div className="flavor-card">
            <img src={mintImg} alt="Mint Chocolate Chip" />
            <h3>Minty Fresh</h3>
            <p>Refreshing peppermint with dark chocolate chunks.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="hero-image" style={{ animation: 'none' }}>
           <img src={heroImg} alt="Ice Cream Making" style={{ transform: 'rotate(-5deg)' }} />
        </div>
        <div className="about-content">
          <h2>Our Sweet Story</h2>
          <p>
            Founded in a small kitchen with a big dream, Frosty Delights has 
            been serving the community since 2010. We believe that ice cream 
            isn't just a dessert—it's an experience that brings people together.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Every batch is churned slowly to ensure the smoothest texture and 
            richest flavor. We use 100% organic dairy and locally sourced 
            fruits to create a taste that's truly unforgettable.
          </p>
          <button className="cta-button" style={{ marginTop: '2rem', background: 'transparent', border: '2px solid #ff6b6b', color: '#ff6b6b' }}>
            Learn More
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Frosty Delights</h4>
            <p>123 Scoops Avenue, Sweet Town</p>
            <p>Phone: (555) 123-4567</p>
          </div>
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Mon - Fri: 11am - 10pm</p>
            <p>Sat - Sun: 10am - 11pm</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '0.5rem' }}>
              <a href="#" style={{ color: 'white' }}>FB</a>
              <a href="#" style={{ color: 'white' }}>IG</a>
              <a href="#" style={{ color: 'white' }}>TW</a>
            </div>
          </div>
        </div>
        <p style={{ opacity: 0.7 }}>&copy; 2026 Frosty Delights Ice Cream Parlor. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
