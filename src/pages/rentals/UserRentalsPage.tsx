import {useCallback, useEffect, useState} from 'react';
import {Typography} from 'antd';
import type {ColumnsType} from 'antd/es/table';
import {Link, Navigate, useParams} from 'react-router-dom';
import {useRentals, type Rental, type FetchRentalsParams} from '../../hooks/api/useRentals.ts';
import {useUsers, type UserProfile} from '../../hooks/api/useUsers.ts';
import {useAuthContext} from '../../context/useAuthContext.ts';
import {usePagedTableState} from '../../components/table/usePagedTableState.ts';
import {usePagedData} from '../../components/table/usePagedData.ts';
import {PagedTable} from '../../components/table/PagedTable.tsx';
import ItemRentalStatusTag from '../../components/ItemRentalStatusTag.tsx';

export default function UserRentalsPage() {
    const {id} = useParams<{id: string}>();
    const {currentUser, isAdmin} = useAuthContext();
    const {fetchMine, fetchByUser} = useRentals();
    const {fetchOne} = useUsers();
    const {state, update, sortOrder} = usePagedTableState();
    const [profile, setProfile] = useState<UserProfile | null>(null);

    const fetcher = useCallback(
        (params: FetchRentalsParams) => id ? fetchByUser(Number(id), params) : fetchMine(params),
        [id, fetchByUser, fetchMine],
    );

    const {pageData, loading} = usePagedData(fetcher, state);

    useEffect(() => {
        if (id) fetchOne(Number(id)).then(setProfile);
    }, [id, fetchOne]);

    if (!currentUser) return <Navigate to="/login" replace/>;
    if (id && !isAdmin) return <Navigate to="/profile/rentals" replace/>;

    const title = id ? (profile ? `${profile.username}'s Rentals` : 'Rentals') : 'My Rentals';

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
            />
        </div>
    );
}
