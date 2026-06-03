import type {ColumnsType} from 'antd/es/table';
import {Navigate, useNavigate} from 'react-router-dom';
import {useUsers, formatRole, type UserProfile} from '../../hooks/api/useUsers.ts';
import {useAuthContext} from '../../context/AuthContext.tsx';
import {usePagedTableState} from '../../components/table/usePagedTableState.ts';
import {usePagedData} from '../../components/table/usePagedData.ts';
import {PagedTable} from '../../components/table/PagedTable.tsx';
import {Button, Tooltip} from "antd";
import {EyeOutlined} from "@ant-design/icons";
import UserRoleTag from "../../components/UserRoleTag.tsx";

export default function UserListPage() {
    const {isAdmin} = useAuthContext();
    const {fetchAll} = useUsers();
    const navigate = useNavigate();
    const {state, update, sortOrder} = usePagedTableState();
    const {pageData, loading} = usePagedData(fetchAll, state);

    if (!isAdmin) return <Navigate to="/items" replace/>;

    const columns: ColumnsType<UserProfile> = [
        {title: 'Username', dataIndex: 'username', key: 'username', sorter: true, sortOrder: sortOrder('username')},
        {
            title: 'Name', key: 'firstName', sorter: true, sortOrder: sortOrder('firstName'),
            render: (_, u) => [u.firstName, u.lastName].filter(Boolean).join(' ') || '—'
        },
        {
            title: 'Email', dataIndex: 'email', key: 'email', sorter: true, sortOrder: sortOrder('email'),
            render: v => v ?? '—'
        },
        {
            title: 'Role', dataIndex: 'role', key: 'role', sorter: true, sortOrder: sortOrder('role'),
            render: (_, u) => <UserRoleTag role={u.role}/>
        },
        {
            width: 1,
            render: (_, u) => <Tooltip title="View"><Button icon={<EyeOutlined/>}
                                                            onClick={() => navigate(`/users/${u.id}`)}/></Tooltip>,
        },
    ];

    return (
        <PagedTable
            columns={columns}
            data={pageData}
            loading={loading}
            state={state}
            update={update}
            searchPlaceholder="Search by username, name or email…"
        />
    );
}
