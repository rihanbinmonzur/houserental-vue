import axios from "axios";

export default axios.create({
  baseURL: "http://localhost/house-rental/public/api",
  headers: {
    "Content-type": "application/json"
  }
});