import React from 'react';
import Navbar from './Navbar';

const Hero = () => {
  return (
    <header className="hero-section">
      <Navbar />
      <div className="hero-content">
        <div className="container text-center">
          <div className="hero-text mx-auto">
            <h1>Experience next generation of mutual fund management</h1>
            <p className="hero-desc">
              Effortlessly navigate the world of mutual fund investments
              <br className="d-none d-md-block" />
              with our innovative platform with cutting-edge tools and
              <br className="d-none d-md-block" />
              insights for smarter, more strategic investments.
            </p>
            <button className="book-btn">
              Book a call modal
              <img src="/src/assets/call_icon.png" className="call-icon" alt="" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;