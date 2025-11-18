import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // proxy will forward to http://localhost:5000 in dev
  timeout: 5000
});

export default api;
