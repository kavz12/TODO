// frontend/src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  // withCredentials: true // not needed for this simple setup
});

export default API;
