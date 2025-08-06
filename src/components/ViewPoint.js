import React from 'react';

const ViewPoint = () => {
  return (
    <div className="view-point">
      <h2>The View Point</h2>
      
      <p>
        Visit the view point that gives a panoramic view of the Hwange Town. 
        You can also see the Hwange Power Station, Mines, The Golf Course from this site.
      </p>
      
      <div className="view-gallery">
        <h3>Views from The View Point</h3>
        <div className="gallery-grid">
          <img src="/images/mainview.jpg" alt="View Point" />
          <img src="/images/viewpointtown.jpg" alt="Hwange Town View" />
          <img src="/images/falls2.jpg" alt="Power Station View" />
        </div>
      </div>
      
      <div className="map-section">
        <h3>Map of Hwange Town</h3>
        <div className="map-container">
          <img src="/images/viewpointtown.jpg" alt="Map of Hwange Town" />
          <div className="map-locations">
            <p>Hwange Local Board</p>
            <p>Housing Office</p>
            <p>Decadent Guest Lodge</p>
            <p>Café Hwange</p>
            <p>Megawatt Primary School</p>
            <p>The Nest</p>
            <p>ZPC Guest Lodge</p>
            <p>Don Bosco Technical College</p>
            <p>Baobab</p>
            <p>Hwange Colliery Company</p>
            <p>Hwange Aerodrome</p>
            <p>Hwange Colliery Company Guest Lodge</p>
            <p>Hwange Power Station</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPoint;