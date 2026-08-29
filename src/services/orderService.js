import axios from "axios";

const API_URL = "http://localhost:3001/orders";

export const getOrders = () => {
  return axios.get(API_URL);
};

export const addOrder = (order) => {
  return axios.post(API_URL, order);
};

export const updateOrderStatus = (id, status) => {
  return axios.patch(`${API_URL}/${id}`, {
    status,
  });
};