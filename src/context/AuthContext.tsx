import {createContext, useCallback, useContext, useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {useAuth} from '../hooks/api/useAuth';

export interface User {
    username: string
    role: string
}

interface AuthContextValue {
    currentUser: User | null
    isAdmin: boolean
    isCustomer: boolean
    login: (username: string, password: string) => Promise<void>
    register: (username: string, password: string, extra?: object) => Promise<void>
    logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null);

function parseToken(token: string): User {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {username: payload.sub, role: payload.role};
}

export function AuthProvider({children}: {children: ReactNode}) {
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const {login: apiLogin, register: apiRegister} = useAuth();

    const currentUser = useMemo(() => token ? parseToken(token) : null, [token]);
    const isAdmin = currentUser?.role === 'ADMIN';
    const isCustomer = currentUser?.role === 'CUSTOMER' || isAdmin;

    const persist = useCallback((t: string) => {
        localStorage.setItem('token', t);
        setToken(t);
    }, []);

    const login = useCallback(async (username: string, password: string) => {
        persist(await apiLogin(username, password));
    }, [apiLogin, persist]);

    const register = useCallback(async (username: string, password: string, extra?: object) => {
        persist(await apiRegister(username, password, extra));
    }, [apiRegister, persist]);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        setToken(null);
    }, []);

    return (
        <AuthContext.Provider value={{currentUser, isAdmin, isCustomer, login, register, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuthContext must be used inside AuthProvider');
    return ctx;
}
