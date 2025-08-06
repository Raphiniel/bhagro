import React from 'react';

const Conference = () => {
  return (
    <div className="conference">
      <h2>Conference Facilities</h2>
      <p>
        We have an 80 sitter conference room and our conference package includes:
      </p>
      
      <ul className="conference-features">
        <li>Projector</li>
        <li>Stationery (pens, notepads, flip charts, whiteboard markers)</li>
        <li>Refreshments (mineral water, cordials and mints)</li>
        <li>Internet access (Unlimited Wi-fi)</li>
        <li>Lunch 3 course meal</li>
        <li>Morning and afternoon teas</li>
      </ul>
      
      <p className="conference-uses">
        Suitable for:
        <span>group meetings</span>
        <span>group sessions</span>
        <span>team training</span>
        <span>seminars</span>
      </p>
      
      <p className="conference-contact">
        For inquiries or bookings, please contact the reception.
      </p>
      
      <div className="conference-gallery">
        <h3>Conference Room</h3>
        <div className="gallery-grid">
          <img src="/images/conf1.jpg" alt="Conference Room" />
          <img src="/images/conf2sofa.jpg" alt="Conference Setup" />
          <img src="/images/conf3.jpg" alt="Conference Break Area" />
        </div>
      </div>
    </div>
  );
};

export default Conference;