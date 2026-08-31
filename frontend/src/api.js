import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const registerUser = async(userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
};

export const loginUser = async(userData) => {
    const response = await API.post("/auth/login", userData);
    return response.data;
};

export default API;
export const createBlog = async(blogData) => {
    const token = localStorage.getItem("token");

    const response = await API.post(
        "/blogs",
        blogData, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};