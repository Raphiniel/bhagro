import React from 'react';

const Facilities = () => {
  return (
    <div className="facilities">
      <h2>Hotel Facilities</h2>
      
      <section className="facility-section">
        <h3>Appliances</h3>
        
        <div className="appliance">
          <h4>1. Air Conditioning</h4>
          <p>
            Every room is equipped with a cooling and warming air conditioning unit for optimal efficiency. 
            Please keep windows and doors closed when air conditioner is in use.
          </p>
        </div>
        
        <div className="appliance">
          <h4>2. Telephone</h4>
          <p>
            Please see the tag attached to the telephone handset for more information. 
            Note that our telephones are meant for use in and around the Hotel only and you cannot phone outside the Hotel. 
            However, you can receive calls from outside via our switchboard.
          </p>
        </div>
        
        <div className="appliance">
          <h4>3. Mini Bar Fridge</h4>
          <p>
            Most of the rooms are equipped with a mini bar fridge. 
            You can order from our main bar and store your refreshments.
          </p>
        </div>
        
        <div className="appliance">
          <h4>4. Television</h4>
          <p>Be guided as follows:</p>
          <ol>
            <li>PSL</li>
            <li>Premier league</li>
            <li>Laliga</li>
            <li>SS Football</li>
            <li>SS Variety</li>
            <li>M Net Movies 2</li>
            <li>M Net Movies 4v</li>
            <li>TNT</li>
            <li>Universal TV</li>
            <li>Studio Universal</li>
            <li>CNN News</li>
            <li>ZTV</li>
            <li>Nat Geo</li>
            <li>SABC</li>
            <li>Family Discovery</li>
          </ol>
        </div>
        
        <div className="appliance">
          <h4>5. Kettle</h4>
          <p>
            Every room has an electrical kettle for those who enjoy tea or coffee.
          </p>
        </div>
        
        <p className="note">
          <strong>N.B.</strong> Please switch off all appliances when not in use or when you are leaving the room.
        </p>
      </section>
      
      <section className="facility-section">
        <h3>Maintenance</h3>
        <p>
          From time to time, things breakdown and require attention but we do our best to restore services as soon as possible. 
          Please contact our maintenance team through reception for any assistance. 
          In case we are unable to repair the fault the same day, depending on availability, we will offer you an alternative room.
        </p>
      </section>
      
      <section className="facility-section">
        <h3>Electricity Supply</h3>
        <p>The supply into the Hotel is 220 volts.</p>
        <p>
          Generator - The Hotel has a standby generator that once switched on, all normal electrical functions are restored.
        </p>
        <p>
          Please help in saving energy by switching off the air conditioner and television when not in use.
        </p>
      </section>
      
      <section className="facility-section">
        <h3>Borehole and Water Supply</h3>
        <p>
          The Hotel runs mainly on borehole water. We live in an area where water supply is generally a problem and supply is intermittent. 
          We therefore appeal for you to use water sparingly because of the scarcity of this resource. 
          Please make sure that all water supply points are tightly closed when not in use.
        </p>
      </section>
    </div>
  );
};

export default Facilities;