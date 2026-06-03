import {useEffect, useMemo, useState} from 'react';
import {Button, Descriptions, Divider, Flex, Space, Typography} from 'antd';
import {useNavigate, useParams} from 'react-router-dom';
import {useItems, type Item} from '../../hooks/api/useItems.ts';
import {useAuthContext} from '../../context/AuthContext.tsx';
import MenuDivider from "antd/lib/menu/MenuDivider";

export default function ItemDetailsPage() {
    const {id} = useParams<{ id: string }>();
    const {fetchOne, remove} = useItems();
    const [item, setItem] = useState<Item | null>(null);
    const navigate = useNavigate();
    const {isAdmin, isCustomer} = useAuthContext();

    useEffect(() => {
        fetchOne(Number(id)).then(setItem);
    }, [fetchOne, id]);

    const handleDelete = async () => {
        await remove(Number(id));
        navigate('/items');
    };

    const items = useMemo(() => {
        if (!item) return;
        return [
            ["Manufacturer", item.producer],
            ["Model", item.model],
            ["Description", item.description],
            ["Available", `${item.availableAmount}/${item.totalAmount}`],
            ["Rent Period", `${item.rentPeriod} days`],
        ].map(([label, value]) => <Descriptions.Item label={label}>{value ?? '—'}</Descriptions.Item>);
    }, [item])

    if (!item) return;

    return (
        <Flex gap="medium" orientation="vertical">
            <Typography.Title>{item.name}</Typography.Title>
            <Descriptions bordered column={1}>
                {items}
            </Descriptions>
            <Flex gap="small">
                {isCustomer && <Button onClick={() => navigate(`/items/${id}/rent`)}>Rent</Button>}
                <Flex/>
                {isAdmin && <Button onClick={() => navigate(`/items/${id}/edit`)}>Edit</Button>}
                {isAdmin && <Button danger onClick={handleDelete}>Delete</Button>}
            </Flex>
        </Flex>
    );
}
