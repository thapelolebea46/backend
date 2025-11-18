import axios from "axios";

// Create an Axios instance with a base URL pointing to the tenants API
const API = axios.create({
  baseURL: "http://localhost:5000/api/tenants",
});

// Fetch all tenants (GET request to "/")
export const getTenants = () => API.get("/");

// Add a new tenant (POST request to "/" with data as the request body)
export const addTenant = (data) => API.post("/", data);

// Update an existing tenant by ID (PUT request to "/:id" with updated data)
export const updateTenant = (id, data) => API.put(`/${id}`, data);

// Delete a tenant by ID (DELETE request to "/:id")
export const deleteTenant = (id) => API.delete(`/${id}`);
