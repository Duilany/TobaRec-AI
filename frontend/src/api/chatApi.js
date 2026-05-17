import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const sendChat = async ({ user_id, session_id, role, message }) => {
  const res = await axios.post(`${BASE_URL}/chat`, {
    user_id,
    session_id,
    role,
    message,
  });
  return res.data;
};

export const getChatHistory = async (user_id, session_id) => {
  const res = await axios.get(`${BASE_URL}/chat`, {
    params: { user_id, session_id },
  });
  return res.data.history;
};
