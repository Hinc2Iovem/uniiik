import { getBearer } from '@/features/Auth/hooks/useAuthStore';
import axios, { AxiosError } from 'axios';


export const customAxios = axios.create({
baseURL: 'http://localhost:8080/api', 
});


customAxios.interceptors.request.use((config) => {
const bearer = getBearer();
if (bearer) {
config.headers = {
...config.headers,
Authorization: bearer,
};
}
return config;
});


customAxios.interceptors.response.use(
    (res) => res,
    (err: AxiosError) => {
    console.error('[API ERROR]', err.response?.status, err.message);
    return Promise.reject(err);
    },
);

