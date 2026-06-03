import {useSearchParams} from 'react-router-dom';
import type {PagedTableState, UpdateParams} from './types';

export function usePagedTableState(): {
    state: PagedTableState;
    update: UpdateParams;
    sortOrder: (field: string) => 'ascend' | 'descend' | undefined;
} {
    const [searchParams, setSearchParams] = useSearchParams();

    const state: PagedTableState = {
        page: Number(searchParams.get('page') ?? '0'),
        size: Number(searchParams.get('size') ?? '10'),
        search: searchParams.get('s') ?? '',
        sort: searchParams.get('sort') ?? undefined,
    };

    const update: UpdateParams = changes =>
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            for (const [k, v] of Object.entries(changes)) {
                if (v === null) next.delete(k);
                else next.set(k, v);
            }
            return next;
        }, {replace: true});

    const sortOrder = (field: string) => {
        if (!state.sort) return undefined;
        const [sortField, sortDir] = state.sort.split(',');
        if (sortField !== field) return undefined;
        return sortDir === 'desc' ? 'descend' as const : 'ascend' as const;
    };

    return {state, update, sortOrder};
}
