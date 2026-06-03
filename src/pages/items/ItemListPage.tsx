import {Button, Checkbox, Popconfirm, Tooltip} from 'antd';
import {DeleteOutlined, EditOutlined, EyeOutlined} from '@ant-design/icons';
import type {ColumnsType} from 'antd/es/table';
import {useNavigate, useSearchParams} from 'react-router-dom';
import {useItems, type Item} from '../../hooks/api/useItems.ts';
import {useAuthContext} from '../../context/useAuthContext.ts';
import {usePagedTableState} from '../../components/table/usePagedTableState.ts';
import {usePagedData} from '../../components/table/usePagedData.ts';
import {PagedTable} from '../../components/table/PagedTable.tsx';

export default function ItemListPage() {
    const {fetchAll, remove} = useItems();
    const navigate = useNavigate();
    const {isAdmin} = useAuthContext();
    const [searchParams] = useSearchParams();
    const {state, update, sortOrder} = usePagedTableState();
    const availableOnly = searchParams.get('available') === 'true';
    const {pageData, loading, refetch} = usePagedData(fetchAll, state, {available: availableOnly || undefined});

    const handleDelete = async (id: number) => {
        await remove(id);
        refetch();
    };

    const columns: ColumnsType<Item> = [
        {title: 'Name', dataIndex: 'name', key: 'name', sorter: true, sortOrder: sortOrder('name')},
        {title: 'Producer', dataIndex: 'producer', key: 'producer', sorter: true, sortOrder: sortOrder('producer')},
        {title: 'Model', dataIndex: 'model', key: 'model', sorter: true, sortOrder: sortOrder('model')},
        {title: 'Available', render: (_, item) => `${item.availableAmount ?? '-'}/${item.totalAmount ?? '-'}`},
        {
            width: 1,
            render: (_, item) => (
                <div className="flex gap-2">
                    <Tooltip title="View"><Button icon={<EyeOutlined/>} onClick={() => navigate(`/items/${item.id}`)}/></Tooltip>
                    {isAdmin && <Tooltip title="Edit"><Button icon={<EditOutlined/>} onClick={() => navigate(`/items/${item.id}/edit`)}/></Tooltip>}
                    {isAdmin && (
                        <Popconfirm title="Delete item?" onConfirm={() => handleDelete(item.id!)}>
                            <Tooltip title="Delete"><Button danger icon={<DeleteOutlined/>}/></Tooltip>
                        </Popconfirm>
                    )}
                </div>
            ),
        },
    ];

    return (
        <PagedTable
            columns={columns}
            data={pageData}
            loading={loading}
            state={state}
            update={update}
            searchPlaceholder="Search by name, producer or description…"
            filters={
                <Checkbox
                    checked={availableOnly}
                    onChange={e => update({available: e.target.checked ? 'true' : null, page: '0'})}
                >
                    Available only
                </Checkbox>
            }
            actions={isAdmin && <Button type="primary" onClick={() => navigate('/items/new')}>New Item</Button>}
        />
    );
}
