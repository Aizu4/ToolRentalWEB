import {Button, DatePicker, Form, InputNumber} from 'antd';
import {Navigate, useNavigate, useParams} from 'react-router-dom';
import {useRentals} from '../../hooks/api/useRentals.ts';
import type {Dayjs} from 'dayjs';
import {useAuthContext} from '../../context/useAuthContext.ts';

interface RentalFormValues {
    startDate: Dayjs
    amount: number
}

export default function ItemRentalPage() {
    const {id} = useParams<{id: string}>();
    const {create} = useRentals();
    const navigate = useNavigate();
    const {currentUser} = useAuthContext();

    if (!currentUser) return <Navigate to="/login" replace/>;

    const onFinish = async ({startDate, amount}: RentalFormValues) => {
        await create({
            itemId: Number(id),
            startDate: startDate.format('YYYY-MM-DD'),
            amount,
        });
        navigate(`/items/${id}`);
    };

    return (
        <Form onFinish={onFinish} layout="vertical">
                <Form.Item name="startDate" label="Start Date" rules={[{required: true}]}>
                    <DatePicker/>
                </Form.Item>
                <Form.Item name="amount" label="Amount" rules={[{required: true}]}>
                    <InputNumber min={1}/>
                </Form.Item>
                <Button type="primary" htmlType="submit">Confirm Rental</Button>
                <Button onClick={() => navigate(-1)}>Cancel</Button>
        </Form>
    );
}
