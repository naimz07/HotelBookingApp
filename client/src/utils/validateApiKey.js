const API_BASE = 'https://localhost:44352';

export default async function validateApiKey(apiKey) {
  try {
    // Attempt a harmless API call with the provided API key
    const res = await fetch(`${API_BASE}/api/HotelBooking/GetAllBooking`, {
      headers: {
        'ApiKey': apiKey
      }
    });
    if (res.status === 401) {
      return { valid: false, error: 'Invalid API Key' };
    }
    if (!res.ok) {
      return { valid: false, error: 'API error: ' + res.statusText };
    }
    return { valid: true };
  } catch (err) {
    return { valid: false, error: err.message };
  }
}
