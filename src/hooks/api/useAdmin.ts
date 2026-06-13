import {useCallback} from 'react';
import client from '../../api/client';

export interface SeedConfig {
    customers: number;
    suspended: number;
    items: number;
    seedRentals: boolean;
    rentalsPerCustomer: number;
    cancelledPct: number;
    lostPct: number;
}

export const DEFAULT_SEED_CONFIG: SeedConfig = {
    customers: 3,
    suspended: 1,
    items: 300,
    seedRentals: true,
    rentalsPerCustomer: 80,
    cancelledPct: 20,
    lostPct: 5,
};

export function useAdmin() {
    const resetDatabase = useCallback(async (config?: SeedConfig): Promise<{status: string; message: string}> => {
        const {data} = await client.post<{status: string; message: string}>('/admin/db/reset', config ?? null);
        return data;
    }, []);

    return {resetDatabase};
}
