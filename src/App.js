import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Background from './components/Background';
import Rooms from './components/Rooms';
import Services from './components/Services';
import Restaurant from './components/Restaurant';
import Bar from './components/Bar';
import Conference from './components/Conference';
import Facilities from './components/Facilities';
import HealthSafety from './components/HealthSafety';
import SwimmingPool from './components/SwimmingPool';
import ViewPoint from './components/ViewPoint';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/background" element={<Background />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/services" element={<Services />} />
            <Route path="/restaurant" element={<Restaurant />} />
            <Route path="/bar" element={<Bar />} />
            <Route path="/conference" element={<Conference />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/health-safety" element={<HealthSafety />} />
            <Route path="/swimming-pool" element={<SwimmingPool />} />
            <Route path="/view-point" element={<ViewPoint />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;