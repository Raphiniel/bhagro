const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock data
const hotelInfo = {
  welcomeMessage: "Welcome to Baobab Hotel...", // Full welcome message
  quickLinks: [
    { title: "Our Rooms", description: "Explore our comfortable accommodations" },
    { title: "Restaurant", description: "Discover our dining options" },
    { title: "Facilities", description: "View our amenities" },
    { title: "Conference", description: "Plan your business events" }
  ]
};

const rooms = {
  description: "All our rooms are non smoking rooms...", // Full description
  roomTypes: [
    {
      type: "Executive Rooms",
      description: "Are charged per room with a maximum number of 2 adults capacity."
    },
    {
      type: "Standard Rooms",
      description: "These are charged per head. We have:",
      options: [
        "Standard Double with a double bed",
        "Standard Twin with 2 three-quarter beds"
      ]
    }
  ],
  policies: {
    checkOut: "10am",
    note: "If you decide to extend your stay with us..."
  }
};

// API routes
app.get('/api/hotel-info', (req, res) => {
  res.json(hotelInfo);
});

app.get('/api/rooms', (req, res) => {
  res.json(rooms);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});