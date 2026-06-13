import {useCallback, useEffect, useState} from 'react';
import {Typography} from 'antd';
import type {ColumnsType} from 'antd/es/table';
import {Link, Navigate, useParams, useSearchParams} from 'react-router-dom';
import {useRentals, type Rental, type RentalStatus, type FetchRentalsParams} from '../../hooks/api/useRentals.ts';
import {useUsers, type UserProfile} from '../../hooks/api/useUsers.ts';
import {useAuthContext} from '../../context/useAuthContext.ts';
import {usePagedTableState} from '../../components/table/usePagedTableState.ts';
import {usePagedData} from '../../components/table/usePagedData.ts';
import {PagedTable} from '../../components/table/PagedTable.tsx';
import ItemRentalStatusTag from '../../components/ItemRentalStatusTag.tsx';
import RentalStatusFilter from '../../components/RentalStatusFilter.tsx';

export default function UserRentalsPage({admin = false}: {admin?: boolean}) {
    const {id} = useParams<{id: string}>();
    const {currentUser} = useAuthContext();
    const {fetchMine, fetchByUser} = useRentals();
    const {fetchOne} = useUsers();
    const {state, update, sortOrder} = usePagedTableState();
    const [searchParams] = useSearchParams();
    const statuses = (searchParams.get('statuses') || '').split(',').filter(Boolean) as RentalStatus[];
    const [profile, setProfile] = useState<UserProfile | null>(null);

    const fetcher = useCallback(
        (params: FetchRentalsParams) => admin && id ? fetchByUser(Number(id), params) : fetchMine(params),
        [admin, id, fetchByUser, fetchMine],
    );

    const {pageData, loading} = usePagedData(fetcher, state, {statuses: statuses.join(',') || undefined});

    useEffect(() => {
        if (admin && id) fetchOne(Number(id)).then(setProfile);
    }, [admin, id, fetchOne]);

    if (!currentUser) return <Navigate to="/login" replace/>;

    const title = admin && id ? (profile ? `${profile.username}'s Rentals` : 'Rentals') : 'My Rentals';

    const columns: ColumnsType<Rental> = [
        {title: 'Item', key: 'item.name', sorter: true, sortOrder: sortOrder('item.name'),
            render: (_, r) => <Link to={`/rentals/${r.id}`}>{r.item.name} ({r.item.producer} · {r.item.model})</Link>},
        {title: 'Amount', dataIndex: 'amount', key: 'amount', sorter: true, sortOrder: sortOrder('amount')},
        {title: 'Start Date', dataIndex: 'startDate', key: 'startDate', sorter: true, sortOrder: sortOrder('startDate')},
        {title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', sorter: true, sortOrder: sortOrder('dueDate')},
        {title: 'Status', key: 'status', sorter: true, sortOrder: sortOrder('status'),
            render: (_, r) => <ItemRentalStatusTag status={r.status} />},
    ];

    return (
        <div className="flex flex-col gap-4">
            <Typography.Title>{title}</Typography.Title>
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
        </div>
    );
}
