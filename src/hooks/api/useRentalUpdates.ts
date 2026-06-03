import {useCallback} from 'react';
import client from '../../api/client';
import type {RentalStatus} from './useRentals';

export interface RentalUpdate {
    id: number
    status: RentalStatus
    createdBy: {id: number; username: string} | null
    createdAt: string
}

export function useRentalUpdates() {
    const fetchForRental = useCallback(async (rentalId: number): Promise<RentalUpdate[]> => {
        const {data} = await client.get<RentalUpdate[]>(`/rentals/${rentalId}/updates`);
        return data;
    }, []);
    return {fetchForRental};
}
