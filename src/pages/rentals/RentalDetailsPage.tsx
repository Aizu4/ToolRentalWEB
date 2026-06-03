import {useCallback, useEffect, useMemo, useState} from 'react';
import {Button, Descriptions, Flex, Popconfirm, Timeline, Typography} from 'antd';
import {Navigate, useParams} from 'react-router-dom';
import {useRentals, type Rental} from '../../hooks/api/useRentals.ts';
import {useRentalUpdates, type RentalUpdate} from '../../hooks/api/useRentalUpdates.ts';
import {useAuthContext} from '../../context/AuthContext.tsx';
import ItemRentalStatusTag from '../../components/ItemRentalStatusTag.tsx';
import RentalStatusDropdown from '../../components/RentalStatusDropdown.tsx';

const STATUS_TIMELINE_COLOR: Record<string, string> = {
    PENDING: 'gold',
    SENT: 'blue',
    DELIVERED: 'green',
    RETURNED: 'gray',
    CANCELLED: 'orange',
    LOST: 'red',
};

export default function RentalDetailsPage() {
    const {id} = useParams<{id: string}>();
    const {fetchOne, update, cancel} = useRentals();
    const {fetchForRental} = useRentalUpdates();
    const {currentUser, isAdmin} = useAuthContext();
    const [rental, setRental] = useState<Rental | null>(null);
    const [updates, setUpdates] = useState<RentalUpdate[]>([]);

    const reloadUpdates = useCallback(() => {
        return fetchForRental(Number(id)).then(setUpdates);
    }, [fetchForRental, id]);

    useEffect(() => {
        fetchOne(Number(id)).then(setRental);
        reloadUpdates();
    }, [fetchOne, id, reloadUpdates]);

    const rows = useMemo(() => {
        if (!rental) return null;
        const entries: [string, React.ReactNode][] = [
            ['Item', `${rental.item.name} (${rental.item.producer} · ${rental.item.model})`],
            ['User', rental.user.username],
            ['Amount', rental.amount],
            ['Start Date', rental.startDate],
            ['Due Date', rental.dueDate],
            ['Status', isAdmin
                ? <RentalStatusDropdown
                    status={rental.status}
                    onChange={async next => {
                        const updated = await update(rental.id, {status: next});
                        setRental(updated);
                        await reloadUpdates();
                    }}
                />
                : <ItemRentalStatusTag status={rental.status}/>],
        ];
        return entries.map(([label, value]) => (
            <Descriptions.Item key={label} label={label}>{value}</Descriptions.Item>
        ));
    }, [rental, isAdmin, update, reloadUpdates]);

    const timelineItems = useMemo(() => updates.map(u => ({
        color: STATUS_TIMELINE_COLOR[u.status] ?? 'gray',
        children: (
            <Flex gap="small" align="center" wrap>
                <ItemRentalStatusTag status={u.status}/>
                <Typography.Text type="secondary">
                    {new Date(u.createdAt).toLocaleString()}
                </Typography.Text>
            </Flex>
        ),
    })), [updates]);

    if (!currentUser) return <Navigate to="/login" replace/>;
    if (!rental) return null;

    return (
        <Flex gap="middle" vertical>
            <Typography.Title>{rental.item.name}</Typography.Title>
            <Descriptions bordered column={1}>{rows}</Descriptions>
            {!isAdmin && currentUser.username === rental.user.username && rental.status === 'PENDING' && (
                <Flex>
                    <Popconfirm
                        title="Cancel this rental?"
                        description="This cannot be undone."
                        okText="Cancel rental"
                        cancelText="Keep"
                        okButtonProps={{danger: true}}
                        onConfirm={async () => {
                            const updated = await cancel(rental.id);
                            setRental(updated);
                            await reloadUpdates();
                        }}
                    >
                        <Button danger>Cancel Rental</Button>
                    </Popconfirm>
                </Flex>
            )}
            {updates.length > 0 && (
                <>
                    <Typography.Title level={4}>History</Typography.Title>
                    <Timeline reverse items={timelineItems}/>
                </>
            )}
        </Flex>
    );
}
