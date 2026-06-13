import {useEffect} from 'react';
import {Button, Form, Input, Typography} from 'antd';
import {Navigate, useNavigate, useParams} from 'react-router-dom';
import {useUsers, type UserProfile} from '../../hooks/api/useUsers.ts';
import {useAuthContext} from '../../context/useAuthContext.ts';

export default function UserEditPage({admin = false}: {admin?: boolean}) {
    const {id} = useParams<{id: string}>();
    const {fetchMe, updateMe, fetchOne, updateOne} = useUsers();
    const [form] = Form.useForm<UserProfile>();
    const navigate = useNavigate();
    const {currentUser} = useAuthContext();

    useEffect(() => {
        const load = admin && id ? fetchOne(Number(id)) : fetchMe();
        load.then(profile => form.setFieldsValue(profile));
    }, [fetchMe, fetchOne, form, id, admin]);

    if (!currentUser) return <Navigate to="/login" replace/>;

    const onFinish = async (values: UserProfile) => {
        if (admin && id) {
            await updateOne(Number(id), values);
            navigate(`/admin/users/${id}`);
        } else {
            await updateMe(values);
            navigate('/profile');
        }
    };

    const cancelPath = admin && id ? `/admin/users/${id}` : '/profile';

    return (
        <Form form={form} onFinish={onFinish} layout="vertical">
                <div className="flex gap-4">
                    <Form.Item className="flex-1" name="firstName" label="First Name">
                        <Input/>
                    </Form.Item>
                    <Form.Item className="flex-1" name="lastName" label="Last Name">
                        <Input/>
                    </Form.Item>
                </div>
                <Form.Item name="email" label="Email" rules={[{type: 'email'}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name="phoneNumber" label="Phone Number">
                    <Input/>
                </Form.Item>
                <Typography.Title level={4}>Address</Typography.Title>
                <div className="flex gap-4">
                    <Form.Item className="flex-1" name={['address', 'country']} label="Country">
                        <Input/>
                    </Form.Item>
                    <Form.Item className="flex-1" name={['address', 'city']} label="City">
                        <Input/>
                    </Form.Item>
                </div>
                <div className="flex gap-4">
                    <Form.Item className="flex-5" name={['address', 'streetName']} label="Street Name">
                        <Input/>
                    </Form.Item>
                    <Form.Item className="flex-1" name={['address', 'streetNumber']} label="Street No.">
                        <Input/>
                    </Form.Item>
                    <Form.Item className="flex-1" name={['address', 'apartment']} label="Apartment">
                        <Input/>
                    </Form.Item>
                    <Form.Item className="flex-2" name={['address', 'postalCode']} label="Postal Code">
                        <Input/>
                    </Form.Item>
                </div>
                <Button type="primary" htmlType="submit">Save</Button>
                <Button onClick={() => navigate(cancelPath)}>Cancel</Button>
        </Form>
    );
}
