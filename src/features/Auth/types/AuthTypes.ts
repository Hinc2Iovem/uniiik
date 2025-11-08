export type UserRoleTypes =  'OWNER'|  'EMPLOYEE' 


export interface UserPublicDTO {
id: number;
username: string;
role: UserRoleTypes;
}


export interface LoginRequest { username: string; password: string }
export interface LoginResponse { token: string }
export interface RegisterRequest { username: string; password: string; role?: UserRoleTypes }
