import React, { useEffect, useState } from 'react';
import { getRooms } from '../services/api';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getRooms();
        setRooms(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="rooms">
      <h2>Our Rooms</h2>
      <p>
        All our rooms are non smoking rooms and are cleaned up to 12pm or earlier. 
        Please note that we are required to clean your room as regularly as possible for health reasons.
      </p>
      
      <div className="room-types">
        <div className="room-card">
          <h3>Executive Rooms</h3>
          <p>Are charged per room with a maximum number of 2 adults capacity.</p>
        </div>
        
        <div className="room-card">
          <h3>Standard Rooms</h3>
          <p>These are charged per head. We have:</p>
          <ul>
            <li>Standard Double with a double bed</li>
            <li>Standard Twin with 2 three-quarter beds</li>
          </ul>
        </div>
      </div>
      
      <div className="room-policies">
        <h3>Check Out Time</h3>
        <p>Check out time is 10am.</p>
        <p>
          <strong>N.B.</strong> If you decide to extend your stay with us, please check with reception for the room availability.
        </p>
      </div>
      
      <div className="room-gallery">
        <h3>Room Gallery</h3>
        <div className="gallery-grid">
          <img src="/images/executive.jpg" alt="Executive Room" />
          <img src="/images/standard.jpg" alt="Standard Double Room" />
          <img src="/images/standardtwin.jpg" alt="Standard Twin Room" />
        </div>
      </div>
    </div>
  );
};

export default Rooms;