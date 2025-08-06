import React from 'react';

const Bar = () => {
  return (
    <div className="bar">
      <h2>Bar (ext 244)</h2>
      <p>
        Our main bar is open throughout the day and closes at 22.00hrs. 
        We offer a variety of alcoholic and non alcoholic drinks and snacks.
      </p>
      
      <div className="drinks-menu">
        <h3>Drinks Menu</h3>
        
        <div className="drinks-category">
          <h4>Soft Drinks</h4>
          <ul>
            <li>Cola</li>
            <li>Lemonade</li>
            <li>Ginger Beer</li>
            <li>Soda Water</li>
            <li>Tonic Water</li>
          </ul>
        </div>
        
        <div className="drinks-category">
          <h4>Juices</h4>
          <ul>
            <li>Orange Juice</li>
            <li>Apple Juice</li>
            <li>Mango Juice</li>
            <li>Passion Fruit Juice</li>
            <li>Pineapple Juice</li>
          </ul>
        </div>
        
        <div className="drinks-category">
          <h4>Cocktails & Mocktails</h4>
          <p>A wide selection of classic and signature cocktails</p>
        </div>
        
        <div className="drinks-category">
          <h4>Local Beers</h4>
          <ul>
            <li>Zambezi Lager</li>
            <li>Bohlingers</li>
            <li>Eagle Lager</li>
          </ul>
        </div>
        
        <div className="drinks-category">
          <h4>Imported beers</h4>
          <ul>
            <li>Heineken</li>
            <li>Corona</li>
            <li>Budweiser</li>
            <li>Guinness</li>
          </ul>
        </div>
        
        <div className="drinks-category">
          <h4>Ciders</h4>
          <ul>
            <li>Savanna Dry</li>
            <li>Hunters Dry</li>
          </ul>
        </div>
        
        <div className="drinks-category">
          <h4>Whiskeys</h4>
          <p>Selection of local and international whiskeys</p>
        </div>
        
        <div className="drinks-category">
          <h4>Liquors</h4>
          <p>Various liquors available</p>
        </div>
        
        <div className="drinks-category">
          <h4>Selection of wines</h4>
          <p>Red, white and sparkling wines</p>
        </div>
        
        <div className="drinks-category">
          <h4>Spirits</h4>
          <p>Full range of spirits including gin, vodka, rum, tequila</p>
        </div>
        
        <div className="drinks-category">
          <h4>Brandy</h4>
          <p>Local and imported brandies</p>
        </div>
      </div>
      
      <div className="bar-gallery">
        <h3>Bar Atmosphere</h3>
        <div className="gallery-grid">
          <img src="/images/bar5.jpg" alt="Bar Interior" />
          <img src="/images/bar3.jpg" alt="Drinks Selection" />
          <img src="/images/bar4.jpg" alt="Outdoor Seating" />
        </div>
      </div>
    </div>
  );
};

export default Bar;