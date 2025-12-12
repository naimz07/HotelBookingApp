import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApiFetch } from '../ApiKeyContext';

const API_BASE = 'https://localhost:44352';

export default function DeleteBooking() {
  const apiFetch = useApiFetch();
  const [deleteId, setDeleteId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    try {
      const res = await apiFetch(`${API_BASE}/api/HotelBooking/DeleteBooking?id=${deleteId}`, {
        method: 'DELETE'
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
      setError(err.message.tostring());
    }
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" className="pretty-home-link">
          <span style={{fontSize: '1.2em', marginRight: '0.3em'}}>&#8592;</span> Home
        </Link>
      </div>
      <h2>Delete Booking</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="Booking ID" value={deleteId} onChange={e => setDeleteId(e.target.value)} required />
        <button type="submit">Delete</button>
      </form>
      {error && <div className="error">{error}</div>}
      {result && (
        <div className="result">{JSON.stringify(result, null, 2)}</div>
      )}
    </div>
  );
}
