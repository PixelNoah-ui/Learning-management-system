import axios from "axios";

export const api = axios.create({
  baseURL: "http://10.153.71.214:8001/api/v1",
});
