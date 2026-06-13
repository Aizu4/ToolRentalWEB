import type {ColumnsType} from 'antd/es/table';
import {Link, useSearchParams} from 'react-router-dom';
import {useRentals, type Rental, type RentalStatus} from '../../hooks/api/useRentals.ts';
import {usePagedTableState} from '../../components/table/usePagedTableState.ts';
import {usePagedData} from '../../components/table/usePagedData.ts';
import {PagedTable} from '../../components/table/PagedTable.tsx';
import RentalStatusDropdown from '../../components/RentalStatusDropdown.tsx';
import RentalStatusFilter from '../../components/RentalStatusFilter.tsx';

export default function RentalListPage() {
    const {fetchAll, update: updateRental} = useRentals();
    const {state, update, sortOrder} = usePagedTableState();
    const [searchParams] = useSearchParams();
    const statuses = (searchParams.get('statuses') || '').split(',').filter(Boolean) as RentalStatus[];
    const {pageData, loading, refetch} = usePagedData(fetchAll, state, {statuses: statuses.join(',') || undefined});

    const columns: ColumnsType<Rental> = [
        {title: 'Item', key: 'item.name', sorter: true, sortOrder: sortOrder('item.name'),
            render: (_, r) => <Link to={`/rentals/${r.id}`}>{r.item.name} ({r.item.producer} · {r.item.model})</Link>},
        {title: 'User', key: 'user.username', sorter: true, sortOrder: sortOrder('user.username'),
            render: (_, r) => r.user.username},
        {title: 'Amount', dataIndex: 'amount', key: 'amount', sorter: true, sortOrder: sortOrder('amount')},
        {title: 'Start Date', dataIndex: 'startDate', key: 'startDate', sorter: true, sortOrder: sortOrder('startDate')},
        {title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', sorter: true, sortOrder: sortOrder('dueDate')},
        {title: 'Status', key: 'status', sorter: true, sortOrder: sortOrder('status'),
            render: (_, r) => (
                <RentalStatusDropdown
                    status={r.status}
                    onChange={async next => { await updateRental(r.id, {status: next}); await refetch(); }}
                />
            )},
    ];

    return (
        <PagedTable
            columns={columns}
            data={pageData}
            loading={loading}
            state={state}
            update={update}
            searchPlaceholder="Search by item name, producer or description…"
            filters={
                <RentalStatusFilter
                    value={statuses}
                    onChange={next => update({statuses: next.length ? next.join(',') : null, page: '0'})}
                />
            }
        />
    );
}
