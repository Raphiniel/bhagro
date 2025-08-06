import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Experience Luxury in the Heart of Hwange</h2>
          <p>Discover the perfect blend of modern comfort and African heritage at Baobab Hotel</p>
          <Link to="/rooms" className="btn">Explore Our Rooms</Link>
        </div>
      </section>

      {/* Quick Links */}
      <section className="section">
        <h2 className="section-title">Our Offerings</h2>
        <div className="room-grid">
          <div className="feature-card">
            <img src="/images/rooms-thumbnail.jpg" alt="Rooms" className="feature-img" />
            <h3>Luxurious Accommodation</h3>
            <p>Experience our elegantly appointed rooms with stunning views</p>
            <Link to="/rooms" className="btn-outline">View Rooms</Link>
          </div>
          
          <div className="feature-card">
            <img src="/images/dining-thumbnail.jpg" alt="Dining" className="feature-img" />
            <h3>Exquisite Dining</h3>
            <p>Savor local and international cuisine at our restaurant</p>
            <Link to="/restaurant" className="btn-outline">View Menu</Link>
          </div>
          
          <div className="feature-card">
            <img src="/images/pool-thumbnail.jpg" alt="Pool" className="feature-img" />
            <h3>Refresh & Relax</h3>
            <p>Unwind at our sparkling swimming pools</p>
            <Link to="/facilities" className="btn-outline">View Facilities</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;