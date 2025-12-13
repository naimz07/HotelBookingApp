import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApiFetch } from '../ApiKeyContext';

const API_BASE = 'https://localhost:44352';

export default function CreateBooking() {
  const apiFetch = useApiFetch();
  const [roomNumber, setRoomNumber] = useState('');
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const params = new URLSearchParams({
        roomNumber,
        firstName,
        surname
      });
      const res = await apiFetch(`${API_BASE}/api/HotelBooking/Create?${params.toString()}`, {
        method: 'POST'
      });
      const contentType = res.headers.get('content-type');
      let data = null;
      let errorText = null;
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        errorText = await res.text();
      }
      if (!res.ok) {
        setError((data && (data.message || data.error)) || errorText || res.statusText);
      } else {
        setResult(data && (data.value || data));
      }
    } catch (err) {
      setError(err.message?.toString?.() || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" className="pretty-home-link">
            <img src="/home.png" alt="Home" style={{ width: '1.6em', height: '1.6em', verticalAlign: 'middle' }} />
        </Link>
      </div>
      <h2>Create Booking</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required />
        <input type="text" placeholder="Surname" value={surname} onChange={e => setSurname(e.target.value)} required />
        <input type="number" className="no-spinner" placeholder="Room Number" value={roomNumber} onChange={e => setRoomNumber(e.target.value)} required />
        <button type="submit">Create</button>
      </form>
      {loading && (
        <div className="loading-spinner" style={{textAlign: 'center', margin: '18px 0'}}>
          <span className="spinner" style={{
            display: 'inline-block',
            width: '2.2em',
            height: '2.2em',
            border: '0.3em solid #e3e8ee',
            borderTop: '0.3em solid #1976d2',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
          }}></span>
        </div>
      )}
      {error && (
        <div className="error">
          {typeof error === 'string'
            ? error
            : error && error.message
              ? error.message
              : JSON.stringify(error, null, 2)}
        </div>
      )}
      {result && (
        <div className="success">
          Booking created successfully!
          {result.id && (
            <div style={{marginTop: 6}}>Booking ID: <b>{result.id}</b></div>
          )}
        </div>
      )}
    </div>
  );
}
