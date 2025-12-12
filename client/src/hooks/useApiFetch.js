import { useApiKey } from '../ApiKeyContext';

export default function useApiFetch() {
  const apiKey = useApiKey();
  return (url, options = {}) => {
    const headers = {
      ...(options.headers || {}),
      'ApiKey': apiKey
    };
    return fetch(url, { ...options, headers });
  };
}
