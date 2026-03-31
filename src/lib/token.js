const TOKEN_KEY = process.env.NEXT_PUBLIC_TOKEN_KEY;

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);

export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export const getTokenKey = () => TOKEN_KEY;
