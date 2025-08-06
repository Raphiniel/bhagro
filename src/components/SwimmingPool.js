import React from 'react';

const SwimmingPool = () => {
  return (
    <div className="swimming-pool">
      <h2>Swimming Pool</h2>
      
      <p>
        We have 2 pools, one for adults and the other one for kids. Do not leave children unattended at the pool area.
      </p>
      <p>
        It is a prosecutable offence to remove white towels from your room. Please inquire about pool towels from the Front Office.
      </p>
      
      <div className="pool-hours">
        <h3>Our Pool opening times are:</h3>
        <p>
          <strong>Summer</strong> - 07.00 – 22.00<br />
          <strong>Winter</strong> - 08.30 – 18.30
        </p>
      </div>
      
      <p className="note">
        <strong>N.B.</strong> No Lifeguard or Swimming Instructor is available.
      </p>
      
      <div className="pool-gallery">
        <h3>Pool Area</h3>
        <div className="gallery-grid">
          <img src="/images/pool.jpg" alt="Adult Pool" />
          <img src="/images/kids.jpg" alt="Kids Pool" />
          <img src="/images/poolchairs.jpg" alt="Pool Area" />
        </div>
      </div>
    </div>
  );
};

export default SwimmingPool;