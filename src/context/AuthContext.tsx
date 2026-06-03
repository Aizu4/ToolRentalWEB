import {createContext, useCallback, useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {useAuth} from '../hooks/api/useAuth';
import {tokenStore} from '../api/tokenStore';
import type {User} from './authTypes';

export interface AuthContextValue {
    currentUser: User | null
    isAdmin: boolean
    isCustomer: boolean
    login: (username: string, password: string) => Promise<void>
    register: (username: string, password: string, extra?: object) => Promise<void>
    logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null);

function parseToken(token: string): User | null {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return {username: payload.sub, role: payload.role};
    } catch {
        return null;
    }
}

export function AuthProvider({children}: {children: ReactNode}) {
    const [token, setToken] = useState<string | null>(tokenStore.get());
    const {login: apiLogin, register: apiRegister} = useAuth();

    const currentUser = useMemo(() => token ? parseToken(token) : null, [token]);
    const isAdmin = currentUser?.role === 'ADMIN';
    const isCustomer = currentUser?.role === 'CUSTOMER' || isAdmin;

    const persist = useCallback((t: string) => {
        tokenStore.set(t);
        setToken(t);
    }, []);

    const login = useCallback(async (username: string, password: string) => {
        persist(await apiLogin(username, password));
    }, [apiLogin, persist]);

    const register = useCallback(async (username: string, password: string, extra?: object) => {
        persist(await apiRegister(username, password, extra));
    }, [apiRegister, persist]);

    const logout = useCallback(() => {
        tokenStore.clear();
        setToken(null);
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({currentUser, isAdmin, isCustomer, login, register, logout}),
        [currentUser, isAdmin, isCustomer, login, register, logout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
