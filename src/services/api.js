import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Adjust based on your backend
});

export const getHotelInfo = () => api.get('/hotel-info');
export const getRooms = () => api.get('/rooms');
export const getServices = () => api.get('/services');
// Add more API calls as needed

export default api;