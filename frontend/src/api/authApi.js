import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

// Register user
export const registerUser = async ({ name, email, password }) => {
  const res = await axios.post(`${BASE_URL}/register`, {
    name,
    email,
    password,
  });
  return res.data; // { id, name, email }
};

// Login user
export const loginUser = async ({ email, password }) => {
  const res = await axios.post(`${BASE_URL}/login`, {
    email,
    password,
  });
  return res.data; // { id, name, email, session_id }
};

export const getProfile = async (user_id) => {
  const res = await axios.get(`${BASE_URL}/profile/${user_id}`);
  return res.data;
};
