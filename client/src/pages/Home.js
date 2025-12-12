import React from 'react';
import { Link } from 'react-router-dom';

export default function Home({ onLogout }) {
  return (
    <div className="container home">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Hotel Booking App</h1>
        {onLogout && (
          <button onClick={onLogout} className="logout-btn">Logout</button>
        )}
      </div>
      <ul>
        <li><Link to="/get-by-id">Get Booking by ID</Link></li>
        <li><Link to="/get-by-client">Get Bookings by Client Name</Link></li>
        <li><Link to="/get-all">Get All Bookings</Link></li>
        <li><Link to="/create">Create Booking</Link></li>
        <li><Link to="/update">Update Booking</Link></li>
        <li><Link to="/delete">Delete Booking</Link></li>
      </ul>
    </div>
  );
}
