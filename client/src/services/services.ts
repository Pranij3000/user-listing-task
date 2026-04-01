import axios from "axios";
import { User } from "../types/types";
const url = "http://localhost:5000/api";

export const registerUser = (user: User) => {
  return axios.post(`${url}/auth/register`, user);
};

export const loginUser = (user: User) => {
  return axios.post(`${url}/auth/login`, user);
};

export const getUsers = () => {
  const token = localStorage.getItem("token");

  const response = axios.get(`${url}/profiles`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.then((res) => res.data);
};
