import { customAxios } from "@/api/axios";
import type { LoginRequest, LoginResponse, RegisterRequest, UserPublicDTO } from "../types/AuthTypes";


export const login = async (payload: LoginRequest) => {
const { data } = await customAxios.post<LoginResponse>('/auth/login', payload);
return data;
};


export const registerUser = async (payload: RegisterRequest) => {
await customAxios.post<void>('/auth/register', payload);
};


export const listUsers = async () => {
const { data } = await customAxios.get<UserPublicDTO[]>('/users');
return data;
};


export const getUser = async (id: number) => {
const { data } = await customAxios.get<UserPublicDTO>(`/users/${id}`);
return data;
};