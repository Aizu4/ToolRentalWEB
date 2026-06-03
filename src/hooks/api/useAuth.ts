import {useCallback} from 'react';
import client from '../../api/client';

export function useAuth() {
    const login = useCallback(async (username: string, password: string): Promise<string> => {
        const {data} = await client.post<{token: string}>('/auth/login', {username, password});
        return data.token;
    }, []);

    const register = useCallback(async (username: string, password: string, extra?: object): Promise<string> => {
        const {data} = await client.post<{token: string}>('/auth/register', {username, password, ...extra});
        return data.token;
    }, []);

    return {login, register};
}
