import axios from "axios";

const API = axios.create({
  baseURL: "http://https://beyondchats-api-9t1a.onrender.com/api",
});

export const fetchArticles = () => API.get("/articles");