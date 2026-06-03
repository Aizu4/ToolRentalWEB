import {useCallback, useEffect, useState} from 'react';
import type {PagedResponse} from '../../hooks/api/useItems';
import type {PagedQueryParams, PagedTableState} from './types';

export function usePagedData<T>(
    fetchAll: (params: PagedQueryParams) => Promise<PagedResponse<T>>,
    state: PagedTableState,
    extraParams?: Record<string, unknown>,
) {
    const [pageData, setPageData] = useState<PagedResponse<T>>({
        content: [], totalElements: 0, totalPages: 0, number: 0, size: state.pageSize,
    });

    const extraKey = JSON.stringify(extraParams ?? {});
    const depsKey = `${state.page}|${state.pageSize}|${state.search}|${state.sortField ?? ''}|${state.sortDirection}|${extraKey}`;

    const [trackedKey, setTrackedKey] = useState(depsKey);
    const [loading, setLoading] = useState(true);

    if (trackedKey !== depsKey) {
        setTrackedKey(depsKey);
        setLoading(true);
    }

    const run = useCallback(() => {
        setLoading(true);
        return fetchAll({
            page: state.page,
            pageSize: state.pageSize,
            s: state.search || undefined,
            sort: state.sortField,
            direction: state.sortDirection,
            ...(extraParams ?? {}),
        })
            .then(setPageData)
            .finally(() => setLoading(false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fetchAll, depsKey]);

    useEffect(() => { run(); }, [run]);

    return {pageData, loading, refetch: run};
}
