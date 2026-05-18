import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const askRag = async (query, userId) => {
  const res = await axios.post(API_URL, {
    query: query,
    user_id: userId,
  });

  return res.data.answer; // ⬅️ return full (answer + chunks)
};
