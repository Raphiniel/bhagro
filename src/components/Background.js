import React from 'react';

const Background = () => {
  return (
    <div className="background">
      <h2>Our Background</h2>
      <p>
        The hotel is nestled on top of the Baobab Hill and etched by the majestic baobab tree- over 600 years old! 
        Baobab Hotel offers an unparalleled scenic view of most of the Hwange town. Like the mighty Baobab tree, 
        the hotel has endured difficult times in the harshest of environments for more than half a century.
      </p>
      <p>
        Our experience over this period has sharpened our commitment to always try the best we can to make your stay 
        with us as comfortable and as homely as possible. With your unfailing support, all is possible.
      </p>
      <p>
        The hotel is situated 105km from the Victoria Falls and about a 100km from Hwange National Park. 
        This easily accessible hotel is surrounded by vast savannah trees and the baobab trees. 
        Being the only hotel in the Hwange town area, the Baobab Hotel can cater to very diverse needs 
        from families, couples, single travellers to tour groups. This 50-room hotel brings the feel of 
        African bush to you as you relax in your en-suite room with a view of the surrounding trees.
      </p>
      
      <div className="location-images">
        <img src="/images/sitting.jpg" alt="Baobab Tree" />
        <img src="/images/hump.jpg" alt="Hotel View" />
      </div>
    </div>
  );
};

export default Background;