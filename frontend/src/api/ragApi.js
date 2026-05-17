import axios from "axios";

const API_URL = "http://127.0.0.1:8000/rag/query";

export const askRag = async (query, userId) => {
  const res = await axios.post(API_URL, {
    query: query,
    user_id: userId,
  });

  return res.data.answer; // ⬅️ return full (answer + chunks)
};
