import axios from "axios";

const API = axios.create({
  // baseURL: "http://43.205.139.131:8000/api",
  baseURL: "http://127.0.0.1:8000/api",
});

export default API;
