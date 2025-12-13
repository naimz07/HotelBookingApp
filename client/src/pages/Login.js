import React, { useState } from 'react';
import validateApiKey from '../utils/validateApiKey';

export default function Login({ onLogin }) {
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!apiKey.trim()) {
      setError('API Key is required.');
      return;
    }
    const { valid, error } = await validateApiKey(apiKey.trim());
    if (!valid) {
      setError(error || 'Invalid API Key');
      return;
    }
    onLogin(apiKey.trim());
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter API Key"
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
          required
        />
        <button type="submit">Login</button>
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
    </div>
  );
}
