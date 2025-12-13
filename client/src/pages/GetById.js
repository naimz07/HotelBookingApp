import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApiFetch } from '../ApiKeyContext';

const API_BASE = 'https://localhost:44352';

export default function GetById() {
    const apiFetch = useApiFetch();
    const [bookingId, setBookingId] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError(null);
      setResult(null);
      try {
        const res = await apiFetch(`${API_BASE}/api/HotelBooking/GetBookingByID?id=${bookingId}`);
        const contentType = res.headers.get('content-type');
        let data = null;
        let errorText = null;
        if (contentType && contentType.includes('application/json')) {
          data = await res.json();
        } else {
          errorText = await res.text();
        }

        // HTTP error
        if (!res.ok) {
          let errMsg = (data && (data.message || data.error)) || errorText || res.statusText;
          setError(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
          return;
        }

        // API returned a string error (e.g., "Invalid ID")
        if (typeof data === 'string') {
          const str = data.trim().toLowerCase();
          if (!str || str.includes('invalid') || str.includes('error') || str.includes('not found')) {
            setError(data);
            return;
          }
        }

        // No data
        if (!data) {
          setError('No booking found.');
          return;
        }

        setResult(data.value !== undefined ? data.value : data);
      } catch (err) {
        setError(err?.message || err?.error || String(err));
      }
    };

    return (
      <div className="container">
        <div style={{ marginBottom: '1rem' }}>
          <Link to="/" className="pretty-home-link">
            <img src="/home.png" alt="Home" style={{ width: '1.6em', height: '1.6em', verticalAlign: 'middle' }} />
          </Link>
        </div>
        <h2>Get Booking by ID</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            className="no-spinner"
            placeholder="Booking ID"
            value={bookingId}
            onChange={e => setBookingId(e.target.value)}
            required
          />
          <button type="submit">Get</button>
        </form>
        {error && (
          <div className="error">
            {typeof error === 'string'
              ? error
              : error && error.message
                ? error.message
                : JSON.stringify(error, null, 2)}
          </div>
        )}
        {result && typeof result === 'object' && !Array.isArray(result) ? (
          <div className="result">
            <table className="booking-table">
              <thead>
                <tr>
                  {Object.keys(result).map((key) => (
                    <th key={key}>
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {Object.values(result).map((val, j) => (
                    <td key={j}>{String(val)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : result && Array.isArray(result) ? (
          <div className="result">
            <table className="booking-table">
              <thead>
                <tr>
                  {Object.keys(result[0]).map((key) => (
                    <th key={key}>
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.map((row, i) => (
                  <tr key={i}>
                    {Object.values(row).map((val, j) => (
                      <td key={j}>{String(val)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : result && (
          <div className="result">{JSON.stringify(result, null, 2)}</div>
        )}
      </div>
    );
}