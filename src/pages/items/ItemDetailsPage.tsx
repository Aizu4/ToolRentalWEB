import {useEffect, useState} from 'react';
import {Button, Flex, Popconfirm, Typography} from 'antd';
import {useNavigate, useParams} from 'react-router-dom';
import {useItems, type Item} from '../../hooks/api/useItems.ts';
import {useAuthContext} from '../../context/useAuthContext.ts';
import FallbackDescriptions from '../../components/FallbackDescriptions.tsx';

export default function ItemDetailsPage({admin = false}: {admin?: boolean}) {
    const {id} = useParams<{ id: string }>();
    const {fetchOne, remove} = useItems();
    const [item, setItem] = useState<Item | null>(null);
    const navigate = useNavigate();
    const {isCustomer} = useAuthContext();

    useEffect(() => {
        fetchOne(Number(id)).then(setItem);
    }, [fetchOne, id]);

    if (!item) return null;

    const handleDelete = async () => {
        await remove(Number(id));
        navigate('/admin/items');
    };

    return (
        <Flex gap="middle" vertical>
            <Typography.Title>{item.name}</Typography.Title>
            <FallbackDescriptions bordered column={1} items={[
                {label: 'Manufacturer', value: item.producer},
                {label: 'Model', value: item.model},
                {label: 'Description', value: item.description},
                {label: 'Available', value: `${item.availableAmount}/${item.totalAmount}`},
                {label: 'Rent Period', value: `${item.rentPeriod} days`},
            ]}/>
            <Flex gap="small">
                {!admin && isCustomer && <Button onClick={() => navigate(`/items/${id}/rent`)}>Rent</Button>}
                <Flex/>
                {admin && <Button onClick={() => navigate(`/admin/items/${id}/edit`)}>Edit</Button>}
                {admin && <Popconfirm title="Delete item?" onConfirm={handleDelete}><Button danger>Delete</Button></Popconfirm>}
            </Flex>
        </Flex>
    );
}
