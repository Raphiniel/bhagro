import React from 'react';

const HealthSafety = () => {
  return (
    <div className="health-safety">
      <h2>Health and Safety</h2>
      
      <section className="health-section">
        <p>
          We would like to alert you that we are in a Malaria prone area and all precautions should be taken to avoid contracting the disease. 
          Please request for a mosquito net if your room does not have one.
        </p>
        <p>
          We also have insect killer sprays in rooms which you can use.
        </p>
        <p className="note">
          <strong>N.B.</strong> Do not remove the insect killer sprays from the rooms.
        </p>
      </section>
      
      <section className="security-section">
        <h3>Security</h3>
        <p>
          We have a 24 hour security team that patrols throughout the entire property, however, 
          do your utmost to secure your belongings as the hotel will not be held accountable for any loss/damage.
        </p>
      </section>
      
      <section className="emergency-section">
        <h3>Emergency numbers</h3>
        <p>In case of any emergency these are the numbers to dial:</p>
        <ul>
          <li>ZRP Hwange – 0281 32750</li>
          <li>FIRE Hwange local Board – 0281 33157</li>
          <li>Dr Muronzi – 0771 928 666 / Dr Makoni 0281 2830988</li>
        </ul>
      </section>
      
      <section className="wildlife-section">
        <h3>Wild Animals</h3>
        <p>
          Wild animals including baboons and monkeys are dangerous!
        </p>
        <p>
          <strong>DO NOT FEED THEM.</strong> Baboons and monkeys will enter rooms through windows and doors that are not closed. 
          Please close all windows and doors especially when leaving your room.
        </p>
      </section>
      
      <div className="safety-gallery">
        <h3>Safety Measures</h3>
        <div className="gallery-grid">
          <img src="/images/mosquito-net.jpg" alt="Mosquito Net" />
          <img src="/images/security.jpg" alt="Security" />
          <img src="/images/wildlife-warning.jpg" alt="Wildlife Warning" />
        </div>
      </div>
    </div>
  );
};

export default HealthSafety;