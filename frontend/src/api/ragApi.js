import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

export const askRag = async (query, userId) => {
  const res = await axios.post(`${BASE_URL}/rag/query`, {
    query: query,
    user_id: userId,
  });

  return res.data.answer;
};
