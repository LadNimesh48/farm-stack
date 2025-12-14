import axios  from "axios";
const axiosClient = axios.create({
    //baseURL:import.meta.env.VITE_APP_BACKEND_URI
    baseURL: "http://127.0.0.1:8000/api/v1",
})
export default axiosClient