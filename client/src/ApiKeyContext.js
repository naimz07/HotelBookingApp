import React, { createContext, useContext } from 'react';

const ApiKeyContext = createContext();

export function ApiKeyProvider({ apiKey, children }) {
  return (
    <ApiKeyContext.Provider value={apiKey}>
      {children}
    </ApiKeyContext.Provider>
  );
}

export function useApiKey() {
  return useContext(ApiKeyContext);
}

// Helper to always include API key in fetch
export function useApiFetch() {
  const apiKey = useApiKey();
  return (url, options = {}) => {
    const headers = {
      ...(options.headers || {}),
      'ApiKey': apiKey
    };
    return fetch(url, { ...options, headers });
  };
}
