//import axios
import axios from "axios";

//create baseURL
const api = axios.create({
  baseURL: "http://localhost:5000/pizzeria", //backend url
});

//export the api
export default api;
