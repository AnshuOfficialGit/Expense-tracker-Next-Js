// services/userService.js
import axios from "axios";
import { baseURL, users, getToken } from "../endpoints";

const listUsers = async (page = 1, limit = 10) => {
    const token = getToken();
    return axios.get(`${baseURL}/${users}?page=${page}&limit=${limit}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
}

const addUsers = async (data: any) => {
    try {
        const token = getToken();
        const result = axios.post(`${baseURL}/${users}`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });
        return result;
    } catch (error) {
        return error;
    }
}


// export const userService = {
//     addUser:

//         getUserById: async(id: string) => {
//     const token = getToken();
//     return axios.get(`${baseURL}/${users}/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//     });
// },
// updateUser: async (id: string, data: any) => {
//     const token = getToken();
//     return axios.put(`${baseURL}/${users}/${id}`, data, {
//         headers: { Authorization: `Bearer ${token}` },
//     });
// },
// };


const userService = {
    listUsers,
    addUsers
}

export default userService;