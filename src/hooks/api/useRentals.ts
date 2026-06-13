import {useCallback} from 'react';
import client from '../../api/client';
import type {PagedResponse} from './useItems';

export type RentalStatus = 'PENDING' | 'SENT' | 'DELIVERED' | 'RETURNED' | 'CANCELLED' | 'LOST'

export interface Rental {
    id: number
    item: { id: number; name: string; producer: string; model: string }
    user: { id: number; username: string }
    startDate: string
    dueDate: string
    amount: number
    status: RentalStatus
}

export interface CreateRentalPayload {
    itemId: number
    startDate: string
    amount: number
}

export interface FetchRentalsParams {
    page?: number
    size?: number
    s?: string
    sort?: string
    statuses?: RentalStatus[] | string
}

export const parseStatusesParam = (raw: string | null): RentalStatus[] =>
    (raw || '').split(',').filter(Boolean) as RentalStatus[];

export const encodeStatusesParam = (statuses: RentalStatus[]): string | null =>
    statuses.length ? statuses.join(',') : null;

const buildParams = ({page = 0, size = 20, s, sort, statuses}: FetchRentalsParams) => {
    const statusesParam = Array.isArray(statuses)
        ? (statuses.length ? statuses.join(',') : undefined)
        : (statuses || undefined);
    return {page, size, s: s || undefined, sort, statuses: statusesParam};
};

export function useRentals() {
    const fetchOne = useCallback(async (id: number): Promise<Rental> => {
        const {data} = await client.get<Rental>(`/rentals/${id}`);
        return data;
    }, []);

    const fetchAll = useCallback(async (params: FetchRentalsParams = {}): Promise<PagedResponse<Rental>> => {
        const {data} = await client.get<PagedResponse<Rental>>('/rentals', {params: buildParams(params)});
        return data;
    }, []);

    const fetchMine = useCallback(async (params: FetchRentalsParams = {}): Promise<PagedResponse<Rental>> => {
        const {data} = await client.get<PagedResponse<Rental>>('/rentals/me', {params: buildParams(params)});
        return data;
    }, []);

    const fetchByUser = useCallback(async (userId: number, params: FetchRentalsParams = {}): Promise<PagedResponse<Rental>> => {
        const {data} = await client.get<PagedResponse<Rental>>(`/users/${userId}/rentals`, {params: buildParams(params)});
        return data;
    }, []);

    const create = useCallback(async (payload: CreateRentalPayload) => {
        const {data} = await client.post('/rentals', payload);
        return data;
    }, []);

    const update = useCallback(async (id: number, patch: Partial<Pick<Rental, 'status'>>): Promise<Rental> => {
        const {data} = await client.patch<Rental>(`/rentals/${id}`, patch);
        return data;
    }, []);

    const cancel = useCallback(async (id: number): Promise<Rental> => {
        const {data} = await client.post<Rental>(`/rentals/${id}/cancel`);
        return data;
    }, []);

    return {fetchOne, fetchAll, fetchMine, fetchByUser, create, update, cancel};
}
