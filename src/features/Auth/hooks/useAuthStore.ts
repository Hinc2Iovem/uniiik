import { create } from 'zustand';


interface AuthState {
token: string | null;
setToken: (t: string | null) => void;
}


const TOKEN_KEY = 'auth.token';


export const useAuthStore = create<AuthState>((set) => ({
token: typeof localStorage !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null,
setToken: (t) => {
if (typeof localStorage !== 'undefined') {
if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY);
}
set({ token: t });
},
}));


export const getBearer = () => {
const t = useAuthStore.getState().token;
return t ? `Bearer ${t}` : undefined;
};