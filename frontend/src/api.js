import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/dishes",
});

export const getDishes = () => API.get("/");
export const toggleDish = (id) => API.put(`/${id}/toggle`);
