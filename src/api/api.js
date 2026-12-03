import axios from "axios";

const api = axios.create({
  baseURL: "https://openlibrary.org",
});

export const searchBooks = async (query) => {
  const response = await api.get("/search.json", {
    params: {
      q: query,
      limit: 20,
      fields: "key,title,author_name,first_publish_year,cover_i",
    },
  });

  return response.data.docs;
};

export default api;
