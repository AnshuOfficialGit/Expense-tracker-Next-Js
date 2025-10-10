import axios from "axios";
import { baseURL, login } from "../../endpoints";
import { LoginType } from "@/mvc/types/auth/login";

const loginUser = async (data: LoginType) => {
    try {
        const result = await axios.post(`${baseURL}/${login}`, data, {
            headers: {
                "Content-Type": "application/json",
            },
            withCredentials: true, // important if your backend sets HTTP-only cookies
        });
        return result; // Axios response includes data, status, etc.
    } catch (error: any) {
        if (error.response) {
            // backend returned an error response (e.g., 400, 401)
            throw error.response; // rethrow to catch in login page
        } else {
            // network or other error
            throw error;
        }
    }
};

const LoginService = {
    loginUser,
};

export default LoginService;
