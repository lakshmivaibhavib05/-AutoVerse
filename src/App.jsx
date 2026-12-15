import { useState } from 'react'
import './App.css'

function App() {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Cars', 'Bikes', 'Electric']

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          AUTO<span>VERSE</span>
          <small>EXPLORE BEYOND LIMITS</small>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <button className="nav-button">Get Started ↗</button>
      </nav>

      {/* HERO SECTION */}
      <main id="home">
        <section className="hero-section">

          <div className="hero-content">
            <div className="hero-label">
              ✦ THE FUTURE OF MOBILITY
            </div>

            <h1>
              EXPLORE
              <br />
              BEYOND
              <br />
              <span>LIMITS.</span>
            </h1>

            <p>
              Discover machines that define performance.
              Explore cars, bikes and electric vehicles
              in an entirely new dimension.
            </p>

            <div className="hero-buttons">
              <button className="primary-button">
                Explore Vehicles ↗
              </button>

              <button className="secondary-button">
                Discover More
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <h3>3D</h3>
                <p>Experience</p>
              </div>

              <div>
                <h3>360°</h3>
                <p>Exploration</p>
              </div>

              <div>
                <h3>∞</h3>
                <p>Possibilities</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow-circle"></div>

            <div className="vehicle-placeholder">
              <span>AV</span>
            </div>

            <div className="visual-tag">
              <span className="status-dot"></span>
              THE NEXT GENERATION
            </div>
          </div>

        </section>

        {/* EXPLORE SECTION */}
        <section className="explore-section" id="explore">

          <div className="section-heading">
            <div>
              <span className="section-label">DISCOVER YOUR DRIVE</span>
              <h2>Explore the <span>Universe.</span></h2>
            </div>

            <p>
              One platform. Every machine.
              Endless possibilities.
            </p>
          </div>

          <div className="category-buttons">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? 'category active' : 'category'
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="vehicle-grid">
            <div className="vehicle-card">
              <div className="vehicle-icon">🏎️</div>
              <span>01 / AUTOMOTIVE</span>
              <h3>Cars</h3>
              <p>Discover performance and luxury.</p>
              <a href="#features">Explore ↗</a>
            </div>

            <div className="vehicle-card">
              <div className="vehicle-icon">🏍️</div>
              <span>02 / TWO WHEELERS</span>
              <h3>Bikes</h3>
              <p>Experience freedom and speed.</p>
              <a href="#features">Explore ↗</a>
            </div>

            <div className="vehicle-card">
              <div className="vehicle-icon">⚡</div>
              <span>03 / ELECTRIC MOBILITY</span>
              <h3>Electric</h3>
              <p>Explore the future of mobility.</p>
              <a href="#features">Explore ↗</a>
            </div>
          </div>

        </section>

        {/* FEATURES */}
        <section className="features-section" id="features">
          <span className="section-label">BUILT FOR EXPLORERS</span>
          <h2>More than just a showroom.</h2>

          <div className="feature-grid">
            <div className="feature-card">
              <span>01</span>
              <h3>3D Showroom</h3>
              <p>Explore vehicles in an interactive 3D environment.</p>
            </div>

            <div className="feature-card">
              <span>02</span>
              <h3>Customization</h3>
              <p>Personalize your vehicle with different options.</p>
            </div>

            <div className="feature-card">
              <span>03</span>
              <h3>Smart Comparison</h3>
              <p>Compare vehicle specifications and performance.</p>
            </div>

            <div className="feature-card">
              <span>04</span>
              <h3>EV Intelligence</h3>
              <p>Understand battery, range and charging information.</p>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer id="about">
        <div className="logo">
          AUTO<span>VERSE</span>
          <small>EXPLORE BEYOND LIMITS</small>
        </div>

        <p>Where technology meets mobility.</p>

        <span>© 2026 AutoVerse. All rights reserved.</span>
      </footer>

    </div>
  )
}

export default App