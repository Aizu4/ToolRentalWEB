export type SortDirection = 'asc' | 'desc';

export interface PagedTableState {
    page: number;
    pageSize: number;
    search: string;
    sortField?: string;
    sortDirection: SortDirection;
}

export interface PagedQueryParams {
    page?: number;
    pageSize?: number;
    s?: string;
    sort?: string;
    direction?: SortDirection;
    [key: string]: unknown;
}

export type UpdateParams = (changes: Record<string, string | null>) => void;
