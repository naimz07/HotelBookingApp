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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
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
      setError(err.message.toString());
    }
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" className="pretty-home-link">
          <span style={{fontSize: '1.2em', marginRight: '0.3em'}}>&#8592;</span> Home
        </Link>
      </div>
      <h2>Update Booking</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="Booking ID" value={updateId} onChange={e => setUpdateId(e.target.value)} required />
        <input type="number" placeholder="Room Number (optional)" value={updateRoomNumber} onChange={e => setUpdateRoomNumber(e.target.value)} />
        <input type="text" placeholder="Client Name (optional)" value={updateClientName} onChange={e => setUpdateClientName(e.target.value)} />
        <button type="submit">Update</button>
      </form>
      {error && <div className="error">{error}</div>}
      {result && (
        <div className="result">{JSON.stringify(result, null, 2)}</div>
      )}
    </div>
  );
}
