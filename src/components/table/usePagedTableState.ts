import {useSearchParams} from 'react-router-dom';
import type {PagedTableState, SortDirection, UpdateParams} from './types';

export function usePagedTableState(): {
    state: PagedTableState;
    update: UpdateParams;
    sortOrder: (field: string) => 'ascend' | 'descend' | undefined;
} {
    const [searchParams, setSearchParams] = useSearchParams();

    const state: PagedTableState = {
        page: Number(searchParams.get('page') ?? '0'),
        pageSize: Number(searchParams.get('pageSize') ?? '10'),
        search: searchParams.get('s') ?? '',
        sortField: searchParams.get('sort') ?? undefined,
        sortDirection: (searchParams.get('direction') ?? 'asc') as SortDirection,
    };

    const update: UpdateParams = changes =>
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            for (const [k, v] of Object.entries(changes))
                v === null ? next.delete(k) : next.set(k, v);
            return next;
        }, {replace: true});

    const sortOrder = (field: string) =>
        state.sortField === field ? (state.sortDirection === 'desc' ? 'descend' as const : 'ascend' as const) : undefined;

    return {state, update, sortOrder};
}
