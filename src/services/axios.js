import axios from 'axios';

// ⚙ Replace this with your backend laptop’s IP address
// Example: http://192.168.1.7:5000 (from ipconfig)
const API_BASE_URL = 'http://192.168.22.137:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;