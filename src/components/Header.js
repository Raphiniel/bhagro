import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="logo-container">
        <img src="/images/logo2bh.jpeg" alt="Baobab Hotel Logo" className="logo" />
        <div className="logo-text">
          <h1>Baobab Hotel</h1>
          <p className="tagline">Where Luxury Meets Nature</p>
        </div>
      </div>
      <nav className="main-nav">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/background">Our Story</Link></li>
          <li><Link to="/rooms">Rooms</Link></li>
          <li><Link to="/restaurant">Dining</Link></li>
          <li><Link to="/facilities">Amenities</Link></li>
          <li><Link to="/conference">Events</Link></li> 
          <li><Link to="/services">Services</Link></li>  
          <li><Link to="/bar">Bar</Link></li>
          <li><Link to="/swimming-pool">Swimming</Link></li>
          {/* <li><Link to="/view-point">ViewPoint</Link></li>
          <li><Link to="/health-safety">Health & Safety</Link></li> */}
        </ul>
      </nav>
    </header>
  );
};

export default Header;