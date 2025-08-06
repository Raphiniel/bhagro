import React from 'react';

const Restaurant = () => {
  return (
    <div className="restaurant">
      <h2>Restaurant (ext 248)</h2>
      
      <section className="restaurant-section">
        <h3>Meal Times</h3>
        <p>
          Our restaurant is open throughout the day and closes at 21:30hrs. Our breakfast is served from 7am-9am. 
          Should you require early breakfast, kindly inform the restaurant or reception a night before. 
          May you also kindly communicate if you wish for any arrangement for late dinners.
        </p>
      </section>
      
      <section className="restaurant-section">
        <h3>Dietary Requirements</h3>
        <p>
          If you have any special dietary requirements or food allergies, please inform the waiters when ordering.
        </p>
      </section>
      
      <section className="coffee-bar">
        <h3>Baobab Coffee Bar</h3>
        <p>
          We have a coffee bar that offers a wide range of coffees throughout the day. 
          The wide selection includes both hot coffees and cold coffees such as:
        </p>
        <ul>
          <li>Cappuccino</li>
          <li>Espresso</li>
          <li>Moccachino</li>
          <li>Hot chocolate</li>
          <li>Iced latte</li>
        </ul>
        <p>You can order from the restaurant.</p>
      </section>
      
      <div className="menu-gallery">
        <h3>Menu Highlights</h3>
        <div className="gallery-grid">
          <img src="/images/rest1.jpg" alt="Breakfast" />
          <img src="/images/rest2.jpg" alt="Lunch" />
          <img src="/images/rest3.jpg" alt="Dinner" />
          <img src="/images/rest4.jpg" alt="Coffee" />
        </div>
      </div>
    </div>
  );
};

export default Restaurant;