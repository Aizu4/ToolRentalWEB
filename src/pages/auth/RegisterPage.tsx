import {Button, Form, Input, Typography} from 'antd';
import {Link, useNavigate} from 'react-router-dom';
import {useAuthContext} from '../../context/useAuthContext.ts';

const {Title} = Typography;

interface FormValues {
    username: string
    password: string
    firstName?: string
    lastName?: string
    email?: string
    phoneNumber?: string
}

export default function RegisterPage() {
    const {register} = useAuthContext();
    const navigate = useNavigate();

    const onFinish = async (values: FormValues) => {
        await register(values.username, values.password, values);
        navigate('/items');
    };

    return (
        <div className="min-h-screen bg-[#141414] flex items-center justify-center py-8">
        <div className="w-full max-w-lg px-4">
            <Title>Register</Title>
            <Form onFinish={onFinish} layout="vertical">
                <div className="flex gap-4">
                    <Form.Item name="firstName" label="First Name" className="flex-1" rules={[{required: true}]}>
                        <Input/>
                    </Form.Item>
                    <Form.Item name="lastName" label="Last Name" className="flex-1" rules={[{required: true}]}>
                        <Input/>
                    </Form.Item>
                </div>
                <Form.Item name="username" label="Username" rules={[{required: true}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name="password" label="Password" rules={[{required: true}]}>
                    <Input.Password/>
                </Form.Item>
                <Form.Item name="email" label="Email" rules={[{required: true}, {type: 'email'}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name="phoneNumber" label="Phone Number">
                    <Input/>
                </Form.Item>
                <Button type="primary" htmlType="submit" block>Register</Button>
            </Form>
            <div className="mt-4">
                Already have an account? <Link to="/login">Login</Link>
            </div>
        </div>
        </div>
    );
}
