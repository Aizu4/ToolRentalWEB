import {useEffect} from 'react';
import {Button, Form, Input, InputNumber} from 'antd';
import {Navigate, useNavigate, useParams} from 'react-router-dom';
import {useItems, type Item} from '../../hooks/api/useItems.ts';
import {useAuthContext} from '../../context/useAuthContext.ts';

export default function ItemEditPage() {
    const {id} = useParams<{ id: string }>();
    const isEdit = !!id;
    const {fetchOne, create, update} = useItems();
    const [form] = Form.useForm<Item>();
    const navigate = useNavigate();
    const {currentUser} = useAuthContext();

    useEffect(() => {
        if (isEdit) fetchOne(Number(id)).then(item => form.setFieldsValue(item));
    }, [fetchOne, form, id, isEdit]);

    if (!currentUser) return <Navigate to="/login" replace/>;

    const onFinish = async (values: Item) => {
        if (isEdit) {
            await update(Number(id), values);
            navigate(`/admin/items/${id}`);
        } else {
            const created = await create(values);
            navigate(`/admin/items/${created!.id}`);
        }
    };

    return (
        <Form form={form} onFinish={onFinish} layout="vertical">
                <Form.Item name="name" label="Name" rules={[{required: true}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name="producer" label="Producer" rules={[{required: true}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name="model" label="Model" rules={[{required: true}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name="description" label="Description">
                    <Input.TextArea/>
                </Form.Item>
                <Form.Item name="totalAmount" label="Total Amount">
                    <InputNumber min={0}/>
                </Form.Item>
                <Form.Item name="rentPeriod" label="Rent Period (days)" rules={[{required: true}]}>
                    <InputNumber min={1}/>
                </Form.Item>
                <Button type="primary" htmlType="submit">{isEdit ? 'Save' : 'Create'}</Button>
                <Button onClick={() => navigate(-1)}>Cancel</Button>
        </Form>
    );
}
