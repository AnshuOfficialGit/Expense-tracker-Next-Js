import { RegisterType } from "@/mvc/types/auth/register";
import { baseURL, register } from "../../endpoints";
import axios from 'axios'
const registerUser = async (data: RegisterType) => {
    try {
        const result = await axios.post(`${baseURL}/${register}`, data, {
            headers: {
                "Content-Type": "application/json",
            }
        })
        return result;
    } catch (error) {
        return error
    }
}

const RegisterService = {
    registerUser,
}
export default RegisterService;
