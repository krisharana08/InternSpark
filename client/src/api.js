import axios from "axios";

const API = axios.create({
  baseURL: "https://internspark-backend.onrender.com/api"
});

export default API;
