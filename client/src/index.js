import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import './styles/index.css';
import './styles/App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import GetById from './pages/GetById';
import GetByClient from './pages/GetByClient';
import GetAll from './pages/GetAll';
import CreateBooking from './pages/CreateBooking';
import UpdateBooking from './pages/UpdateBooking';
import DeleteBooking from './pages/DeleteBooking';
import Login from './pages/Login';
import { ApiKeyProvider } from './ApiKeyContext';



function AppRouter() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('apiKey') || '');

  const handleLogin = (key) => {
    setApiKey(key);
    localStorage.setItem('apiKey', key);
  };
  const handleLogout = () => {
    setApiKey('');
    localStorage.removeItem('apiKey');
  };

  return (
    <BrowserRouter>
      {!apiKey ? (
        <Login onLogin={handleLogin} />
      ) : (
        <ApiKeyProvider apiKey={apiKey}>
          <Routes>
            <Route path="/" element={<Home onLogout={handleLogout} />} />
            <Route path="/get-by-id" element={<GetById />} />
            <Route path="/get-by-client" element={<GetByClient />} />
            <Route path="/get-all" element={<GetAll />} />
            <Route path="/create" element={<CreateBooking />} />
            <Route path="/update" element={<UpdateBooking />} />
            <Route path="/delete" element={<DeleteBooking />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </ApiKeyProvider>
      )}
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);

reportWebVitals();
