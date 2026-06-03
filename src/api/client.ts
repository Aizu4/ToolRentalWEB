import axios, {AxiosError} from 'axios';
import {notify} from '../notifications.ts';
import {tokenStore} from './tokenStore.ts';

const client = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
});

client.interceptors.request.use(config => {
    const token = tokenStore.get();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

interface SpringErrorBody {
    message?: string
    error?: string
}

client.interceptors.response.use(
    response => response,
    (error: AxiosError<SpringErrorBody>) => {
        if (!error.response) {
            notify.error({title: 'Network error', description: error.message});
            return Promise.reject(error);
        }
        const {status, statusText, data} = error.response;
        const description = data?.message || data?.error || statusText || error.message;
        notify.error({title: `Request failed (${status})`, description});
        return Promise.reject(error);
    },
);

export default client;
