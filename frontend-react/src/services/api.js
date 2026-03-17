import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

export const getVendors = () => API.get("/vendors");
export const getProducts = () => API.get("/products");
export const getOrders = () => API.get("/purchase-orders");
export const createPO = (data) => API.post("/create-po", data);