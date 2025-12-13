import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApiFetch } from '../ApiKeyContext';

const API_BASE = 'https://localhost:44352';

export default function DeleteBooking() {
  const apiFetch = useApiFetch();
  const [deleteId, setDeleteId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    const idNum = Number(deleteId);
    if (!deleteId || isNaN(idNum) || idNum <= 0 || !Number.isInteger(idNum)) {
      setError('Please enter a valid positive integer Booking ID.');
      return;
    }
    // Check if booking exists before showing confirmation
    try {
      const res = await apiFetch(`${API_BASE}/api/HotelBooking/GetBookingByID?id=${deleteId}`);
      let data = null;
      let errorText = null;
      const contentType = res.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        errorText = await res.text();
      }
      // Debug: log the response for troubleshooting
      console.log('DEBUG DeleteBooking: API response for booking check:', { data, errorText, status: res.status });
      // Check for statusCode 404 in JSON response
      if (data && data.statusCode === 404) {
        setError('No booking found with the provided ID.');
        return;
      }
      // Check for 204 No Content (non-existent booking)
      if (res.status === 204) {
        setError('No booking found with the provided ID.');
        return;
      }
      if (!res.ok) {
        setError((data && (data.message || data.error)) || errorText || 'No booking found with the provided ID.');
        return;
      }
      setShowConfirm(true);
    } catch (err) {
      setError('Error checking booking ID: ' + (err.message || err.toString()));
    }
  };

  const handleConfirmDelete = async () => {
    setError(null);
    setResult(null);
    setShowConfirm(false);
    setLoading(true);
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
      setError(err.message?.toString() || 'Unknown error');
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
      <h2>Delete Booking</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" className="no-spinner" placeholder="Booking ID" value={deleteId} onChange={e => setDeleteId(e.target.value)} required />
        <button type="submit">Delete</button>
      </form>
      {showConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '14px',
            boxShadow: '0 6px 32px rgba(0,0,0,0.18)',
            padding: '2.2em 2.5em 1.5em 2.5em',
            minWidth: 320,
            maxWidth: '90vw',
            textAlign: 'center',
            border: '1.5px solid #ffe58f',
            position: 'relative'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.7em',
              marginBottom: '1.2em'
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" style={{marginBottom: 8}}><circle cx="12" cy="12" r="12" fill="#fff3cd"/><path d="M12 8v4" stroke="#faad14" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="16" r="1" fill="#faad14"/></svg>
              <h3 style={{color: '#ad6800', margin: 0, fontWeight: 700, fontSize: '1.18em'}}>Confirm Deletion</h3>
              <p style={{color: '#ad6800', margin: 0, fontSize: '1.05em'}}>Are you sure you want to delete booking ID <b>{deleteId}</b>?</p>
            </div>
            <div style={{display: 'flex', justifyContent: 'center', gap: '1.2em'}}>
              <button onClick={handleConfirmDelete} style={{
                background: 'linear-gradient(90deg,#ff4d4f 60%,#ff7875 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                padding: '0.7em 2.1em',
                fontWeight: 600,
                fontSize: '1em',
                boxShadow: '0 1px 4px rgba(255,77,79,0.10)',
                cursor: 'pointer',
                transition: 'background 0.18s'
              }}>Yes, Delete</button>
              <button onClick={() => setShowConfirm(false)} style={{
                background: '#f0f0f0',
                color: '#333',
                border: 'none',
                borderRadius: 6,
                padding: '0.7em 2.1em',
                fontWeight: 500,
                fontSize: '1em',
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
                cursor: 'pointer',
                transition: 'background 0.18s'
              }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      {/* Always show error messages in the same styled box, including API errors and validation */}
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
        <div className="success">Booking deleted successfully!</div>
      )}
    </div>
  );
}
