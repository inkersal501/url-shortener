import axios from "axios";
const api_endpoint = import.meta.env.VITE_API_BASE_URL;

export const shortenUrl = async (longUrl) => {
  const res = await axios.post(`${api_endpoint}/shorten`, { longUrl });
  return res.data;
};
