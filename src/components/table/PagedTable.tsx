import type {ReactNode} from 'react';
import {Input, Table} from 'antd';
import type {ColumnsType} from 'antd/es/table';
import type {SorterResult, TableCurrentDataSource} from 'antd/es/table/interface';
import type {PagedResponse} from '../../hooks/api/useItems';
import type {PagedTableState, UpdateParams} from './types';

interface PagedTableProps<T> {
    columns: ColumnsType<T>;
    data: PagedResponse<T>;
    loading: boolean;
    state: PagedTableState;
    update: UpdateParams;
    searchPlaceholder: string;
    filters?: ReactNode;
    actions?: ReactNode;
    rowKey?: string;
}

export function PagedTable<T extends object>({
    columns, data, loading, state, update, searchPlaceholder, filters, actions, rowKey = 'id',
}: PagedTableProps<T>) {
    const handleChange = (
        _: unknown,
        __: unknown,
        sorter: SorterResult<T> | SorterResult<T>[],
        extra: TableCurrentDataSource<T>,
    ) => {
        if (extra.action !== 'sort') return;
        const s = Array.isArray(sorter) ? sorter[0] : sorter;
        update(s.order
            ? {sort: String(s.columnKey ?? ''), direction: s.order === 'descend' ? 'desc' : 'asc', page: '0'}
            : {sort: null, direction: null, page: '0'});
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
                <Input.Search
                    placeholder={searchPlaceholder}
                    allowClear
                    defaultValue={state.search}
                    className="max-w-sm"
                    onSearch={v => update({s: v || null, page: '0'})}
                    onChange={e => { if (!e.target.value) update({s: null, page: '0'}); }}
                />
                {filters}
                {actions && <div className="ml-auto">{actions}</div>}
            </div>
            <Table<T>
                rowKey={rowKey}
                dataSource={data.content}
                loading={loading}
                columns={columns}
                onChange={handleChange}
                pagination={{
                    current: data.number + 1,
                    pageSize: data.size,
                    total: data.totalElements,
                    onChange: (p, ps) => update({page: String(p - 1), pageSize: String(ps)}),
                }}
            />
        </div>
    );
}
