import axios from "axios";

const API_URL = "http://localhost:5005";


const signup = (userData) => {
  return axios.post(`${API_URL}/auth/signup`, userData);
};

const login = (userData) => {
  return axios.post(`${API_URL}/auth/login`, userData);
};


const verify = (token) => {
  return axios.get(`${API_URL}/auth/verify`, {
    headers: { Authorization: `Bearer ${token}` }
  });
};

const authService = { signup, login, verify };
export default authService;