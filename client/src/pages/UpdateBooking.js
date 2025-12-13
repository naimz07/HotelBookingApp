import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApiFetch } from '../ApiKeyContext';

const API_BASE = 'https://localhost:44352';

export default function UpdateBooking() {
  const apiFetch = useApiFetch();
  const [updateId, setUpdateId] = useState('');
  const [updateRoomNumber, setUpdateRoomNumber] = useState('');
  const [updateClientName, setUpdateClientName] = useState('');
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
        id: updateId,
        roomNumber: updateRoomNumber,
        clientName: updateClientName
      });
      const res = await apiFetch(`${API_BASE}/api/HotelBooking/Update?${params.toString()}`, {
        method: 'PUT'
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
      <h2>Update Booking</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" className="no-spinner" placeholder="Booking ID" value={updateId} onChange={e => setUpdateId(e.target.value)} required />
        <input type="text" placeholder="Client Name (optional)" value={updateClientName} onChange={e => setUpdateClientName(e.target.value)} />
        <input type="number" className="no-spinner" placeholder="Room Number (optional)" value={updateRoomNumber} onChange={e => setUpdateRoomNumber(e.target.value)} />
        <button type="submit">Update</button>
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
        <div className="success">Booking updated successfully!</div>
      )}
    </div>
  );
}
