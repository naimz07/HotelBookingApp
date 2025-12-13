import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApiFetch } from '../ApiKeyContext';

const API_BASE = 'https://localhost:44352';

export default function GetAll() {
  const apiFetch = useApiFetch();
  const [result, setResult] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGetAll = async () => {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/HotelBooking/GetAllBooking`);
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

  // Filter and paginate bookings
  const filtered = useMemo(() => {
    if (!Array.isArray(result)) return [];
    if (!search.trim()) return result;
    const s = search.trim().toLowerCase();
    return result.filter(row =>
      Object.values(row).some(val => String(val).toLowerCase().includes(s))
    );
  }, [result, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  // Reset to page 1 if search or result changes
  React.useEffect(() => { setPage(1); }, [search, result]);

  return (
    <div className="container">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/" className="pretty-home-link">
            <img src="/home.png" alt="Home" style={{ width: '1.6em', height: '1.6em', verticalAlign: 'middle' }} />
        </Link>
      </div>
      <h2>Get All Bookings</h2>
      <button className="full-width-btn" onClick={handleGetAll}>Get All</button>
      <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0 18px 0', gap: '1em' }}>
        <input
          type="text"
          placeholder="Search bookings..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, maxWidth: 320, padding: '7px 12px', fontSize: '1.05em', borderRadius: 6, border: '1px solid #b0b8c9' }}
          aria-label="Search bookings"
        />
        {Array.isArray(result) && result.length > 0 && (
          <span style={{ color: '#888', fontSize: '0.98em' }}>{filtered.length} found</span>
        )}
      </div>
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
        <div className="result" style={{padding: 0}}>
          <table style={{width: '100%', borderCollapse: 'separate', borderSpacing: 0, fontSize: '1.08em'}}>
            <thead>
              <tr style={{background: 'linear-gradient(90deg, #317aceff 60%, #317aceff 100%)'}}>
                {Object.keys(result[0]).map((key, idx, arr) => (
                  <th
                    key={key}
                    style={{
                      padding: '14px 10px',
                      borderBottom: '3px solid #1565c0',
                      textAlign: 'left',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '1.13em',
                      letterSpacing: '0.03em',
                      borderTopLeftRadius: idx === 0 ? '10px' : 0,
                      borderTopRightRadius: idx === arr.length - 1 ? '10px' : 0,
                      background: 'none',
                    }}
                  >
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((row, i) => (
                <tr key={i} style={{background: i % 2 === 0 ? '#f9fafb' : '#fff'}}>
                  {Object.values(row).map((val, j) => (
                    <td key={j} style={{padding: '8px 8px', borderBottom: '1px solid #e3e8ee'}}>{String(val)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {/* Pagination controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, margin: '18px 0' }}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Previous page"
              style={{ padding: '6px 16px', borderRadius: 5, border: '1px solid #b0b8c9', background: page === 1 ? '#e3e8ee' : '#1976d2', color: page === 1 ? '#888' : '#fff', fontWeight: 500, cursor: page === 1 ? 'not-allowed' : 'pointer' }}
            >
              Prev
            </button>
            <span style={{ fontSize: '1.05em', color: '#1976d2', fontWeight: 600 }}>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              aria-label="Next page"
              style={{ padding: '6px 16px', borderRadius: 5, border: '1px solid #b0b8c9', background: page === totalPages ? '#e3e8ee' : '#1976d2', color: page === totalPages ? '#888' : '#fff', fontWeight: 500, cursor: page === totalPages ? 'not-allowed' : 'pointer' }}
            >
              Next
            </button>
          </div>
        </div>
      )}
      {Array.isArray(result) && result.length === 0 && (
        <div className="result">No bookings found.</div>
      )}
      {!Array.isArray(result) && result && (
        <div className="result">{JSON.stringify(result, null, 2)}</div>
      )}
    </div>
  );
}
