import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApiFetch } from '../ApiKeyContext';

const API_BASE = 'https://localhost:44352';

export default function GetByClient() {
  const apiFetch = useApiFetch();
  const [clientName, setClientName] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/HotelBooking/GetBookingsByClientName?clientName=${encodeURIComponent(clientName)}`);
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
      <h2>Get Bookings by Client Name</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Client Name" value={clientName} onChange={e => setClientName(e.target.value)} required />
        <button type="submit">Get</button>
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
      {Array.isArray(result) && result.length > 0 && (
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
      )}
      {Array.isArray(result) && result.length === 0 && (
        <div className="result">No bookings found.</div>
      )}
      {!Array.isArray(result) && result && typeof result === 'object' ? (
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
      ) : !Array.isArray(result) && result && (
        <div className="result">{JSON.stringify(result, null, 2)}</div>
      )}
    </div>
  );
}
