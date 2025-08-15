import axios from "axios";

const API = axios.create({
  baseURL: "http://3.111.150.172:8000/api",
});

export default API;
