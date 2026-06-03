import {useCallback} from 'react';
import client from '../../api/client';
import type {PagedResponse} from './useItems';

export interface Address {
    country?: string
    city?: string
    streetName?: string
    streetNumber?: string
    apartment?: string
    postalCode?: string
}

export interface UserProfile {
    id: number
    username: string
    role: string
    firstName?: string
    lastName?: string
    email?: string
    phoneNumber?: string
    address?: Address
    suspensionReason?: string
}

export function formatRole(role: string): string {
    if (role === 'SUSPENDED') return 'customer (suspended)';
    return role.toLowerCase();
}

export function useUsers() {
    const fetchMe = useCallback(async (): Promise<UserProfile> => {
        const {data} = await client.get<UserProfile>('/users/me');
        return data;
    }, []);

    const updateMe = useCallback(async (payload: Partial<UserProfile>): Promise<UserProfile> => {
        const {data} = await client.patch<UserProfile>('/users/me', payload);
        return data;
    }, []);

    const fetchOne = useCallback(async (id: number): Promise<UserProfile> => {
        const {data} = await client.get<UserProfile>(`/users/${id}`);
        return data;
    }, []);

    const updateOne = useCallback(async (id: number, payload: Partial<UserProfile>): Promise<UserProfile> => {
        const {data} = await client.patch<UserProfile>(`/users/${id}`, payload);
        return data;
    }, []);

    const fetchAll = useCallback(async (params: {page?: number; pageSize?: number; s?: string; sort?: string; direction?: 'asc' | 'desc'} = {}): Promise<PagedResponse<UserProfile>> => {
        const {page = 0, pageSize = 20, s, sort, direction} = params;
        const {data} = await client.get<PagedResponse<UserProfile>>('/users', {params: {page, pageSize, s: s || undefined, sort, direction}});
        return data;
    }, []);

    const suspend = useCallback(async (id: number, reason?: string): Promise<UserProfile> => {
        const {data} = await client.post<UserProfile>(`/users/${id}/suspend`, {reason});
        return data;
    }, []);

    const unsuspend = useCallback(async (id: number): Promise<UserProfile> => {
        const {data} = await client.delete<UserProfile>(`/users/${id}/suspend`);
        return data;
    }, []);

    return {fetchAll, fetchMe, updateMe, fetchOne, updateOne, suspend, unsuspend};
}
