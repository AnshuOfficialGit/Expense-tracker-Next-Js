import { RegisterType } from "@/mvc/types/auth/register";
import { baseURL, login } from "../../endpoints";
import axios from 'axios'
import { LoginType } from "@/mvc/types/auth/login";
const loginUser = async (data: LoginType) => {
    try {
        const result = await axios.post(`${baseURL}/${login}`, data, {
            headers: {
                "Content-Type": "application/json",
            }
        })
        return result;
    } catch (error) {
        return error
    }
}

const LoginService = {
    loginUser,
}
export default LoginService;
