import Cookies from 'js-cookie';
export const baseURL = "http://localhost:3000/api";

export const register = "/auth/register";
export const login = "/auth/login";

export const users = '/users';


export const getToken = () => {
    const token = Cookies.get("token");
    return token;
}
