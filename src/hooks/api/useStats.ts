import {useCallback} from 'react';
import client from '../../api/client';

export interface RentalsPerMonthPoint {
    month: string;
    status: RentalStatus;
    count: number;
}

import type {RentalStatus} from './useRentals';

export interface ActiveRentalsPoint {
    ts: string;
    status: RentalStatus;
    count: number;
}

export function useStats() {
    const rentalsPerMonth = useCallback(async (months = 12): Promise<RentalsPerMonthPoint[]> => {
        const {data} = await client.get<RentalsPerMonthPoint[]>('/stats/rentals-per-month', {params: {months}});
        return data;
    }, []);

    const activeRentalsOverTime = useCallback(async (minutes: number): Promise<ActiveRentalsPoint[]> => {
        const {data} = await client.get<ActiveRentalsPoint[]>('/stats/active-rentals-over-time', {params: {minutes}});
        return data;
    }, []);

    return {rentalsPerMonth, activeRentalsOverTime};
}
