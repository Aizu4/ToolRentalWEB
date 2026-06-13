import {useCallback, useMemo} from 'react';
import {useSearchParams} from 'react-router-dom';
import type {PagedTableState, UpdateParams} from './types';

export function usePagedTableState(): {
    state: PagedTableState;
    update: UpdateParams;
    sortOrder: (field: string) => 'ascend' | 'descend' | undefined;
} {
    const [searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get('page') ?? '0');
    const size = Number(searchParams.get('size') ?? '10');
    const search = searchParams.get('s') ?? '';
    const sort = searchParams.get('sort') ?? undefined;

    const state = useMemo<PagedTableState>(
        () => ({page, size, search, sort}),
        [page, size, search, sort],
    );

    const update = useCallback<UpdateParams>(changes =>
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            for (const [k, v] of Object.entries(changes)) {
                if (v === null) next.delete(k);
                else next.set(k, v);
            }
            return next;
        }, {replace: true}),
    [setSearchParams]);

    const sortOrder = useCallback((field: string) => {
        if (!sort) return undefined;
        const [sortField, sortDir] = sort.split(',');
        if (sortField !== field) return undefined;
        return sortDir === 'desc' ? 'descend' as const : 'ascend' as const;
    }, [sort]);

    return {state, update, sortOrder};
}
