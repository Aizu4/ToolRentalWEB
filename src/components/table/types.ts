export interface PagedTableState {
    page: number;
    size: number;
    search: string;
    sort?: string;
}

export interface PagedQueryParams {
    page?: number;
    size?: number;
    s?: string;
    sort?: string;
    [key: string]: unknown;
}

export type UpdateParams = (changes: Record<string, string | null>) => void;
