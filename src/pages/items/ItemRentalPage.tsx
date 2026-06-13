import {useEffect, useState} from 'react';
import {Button, DatePicker, Form, InputNumber} from 'antd';
import {Navigate, useNavigate, useParams} from 'react-router-dom';
import {useRentals} from '../../hooks/api/useRentals.ts';
import {useItems, type Item} from '../../hooks/api/useItems.ts';
import dayjs, {type Dayjs} from 'dayjs';
import {useAuthContext} from '../../context/useAuthContext.ts';

interface RentalFormValues {
    startDate: Dayjs
    amount: number
}

export default function ItemRentalPage() {
    const {id} = useParams<{id: string}>();
    const {create} = useRentals();
    const {fetchOne} = useItems();
    const [item, setItem] = useState<Item | null>(null);
    const navigate = useNavigate();
    const {currentUser} = useAuthContext();

    useEffect(() => {
        fetchOne(Number(id)).then(setItem);
    }, [fetchOne, id]);

    if (!currentUser) return <Navigate to="/login" replace/>;

    const onFinish = async ({startDate, amount}: RentalFormValues) => {
        await create({
            itemId: Number(id),
            startDate: startDate.format('YYYY-MM-DD'),
            amount,
        });
        navigate(`/items/${id}`);
    };

    const today = dayjs().startOf('day');
    const maxAmount = item?.availableAmount ?? 1;

    return (
        <Form
            onFinish={onFinish}
            layout="vertical"
            initialValues={{startDate: today, amount: 1}}
        >
                <Form.Item name="startDate" label="Start Date" rules={[{required: true}]}>
                    <DatePicker disabledDate={d => d.isBefore(today, 'day')}/>
                </Form.Item>
                <Form.Item name="amount" label="Amount" rules={[{required: true}]}>
                    <InputNumber min={1} max={maxAmount}/>
                </Form.Item>
                <Button type="primary" htmlType="submit">Confirm Rental</Button>
                <Button onClick={() => navigate(-1)}>Cancel</Button>
        </Form>
    );
}
