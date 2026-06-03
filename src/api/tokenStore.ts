const KEY = 'token';

export const tokenStore = {
    get: () => localStorage.getItem(KEY),
    set: (token: string) => localStorage.setItem(KEY, token),
    clear: () => localStorage.removeItem(KEY),
};
