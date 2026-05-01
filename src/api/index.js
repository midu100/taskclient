import axios from 'axios';
import { getCookie } from '../components/common/Services';

const api = axios.create({
    baseURL : import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
    withCredentials: true,
    headers : {
        "content-Type" : "application/json",
    }
})

api.interceptors.request.use(
    (config) => {
        const token = getCookie('X_AS-TOKEN')
        if(token){
            config.headers.Authorization = `${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export const authServices = {
    login : async (loginData)=>{
       const res = await api.post('/auth/signin',loginData)
       return res.data
    },
    signup : async (SignupData)=>{
       const res = await api.post('/auth/signup',SignupData)
       return res.data
    },
    getProfile : async ()=>{
        const res = await api.get('/auth/profile')
        return res.data
    }
}

