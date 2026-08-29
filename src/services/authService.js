import axios from "axios";

const API_URL = "http://localhost:3001/users";

export const registerUser = (user) => {
  return axios.post(API_URL, user);
};

export const getUsers = () => {
  return axios.get(API_URL);
};

export const updateUser = (id, userData) => {
  return axios.put(`${API_URL}/${id}`, userData);
};
