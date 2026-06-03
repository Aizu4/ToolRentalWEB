import {useCallback} from 'react';
import client from '../../api/client';

export interface Item {
    id?: number
    name: string
    producer: string
    model: string
    description?: string
    totalAmount?: number
    availableAmount?: number
    rentPeriod: number
}

export interface PagedResponse<T> {
    content: T[]
    totalElements: number
    totalPages: number
    number: number
    size: number
}

export interface FetchItemsParams {
    page?: number
    size?: number
    s?: string
    available?: boolean
    sort?: string
}

export function useItems() {
    const fetchAll = useCallback(async (params: FetchItemsParams = {}): Promise<PagedResponse<Item>> => {
        const {page = 0, size = 20, s, available, sort} = params;
        const {data} = await client.get<PagedResponse<Item>>('/items', {
            params: {page, size, s: s || undefined, available, sort},
        });
        return data;
    }, []);

    const fetchOne = useCallback(async (id: number) => {
        const {data} = await client.get<Item>(`/items/${id}`);
        return data;
    }, []);

    const create = useCallback(async (payload: Item) => {
        const {data} = await client.post<Item>('/items', payload);
        return data;
    }, []);

    const update = useCallback(async (id: number, payload: Partial<Item>) => {
        const {data} = await client.patch<Item>(`/items/${id}`, payload);
        return data;
    }, []);

    const remove = useCallback(async (id: number) => {
        await client.delete(`/items/${id}`);
    }, []);

    return {fetchAll, fetchOne, create, update, remove};
}
