import {Button, Form, Input, Typography} from 'antd';
import {Link, useNavigate} from 'react-router-dom';
import {useAuthContext} from '../../context/useAuthContext.ts';

const {Title} = Typography;

interface FormValues {
    username: string
    password: string
}

export default function LoginPage() {
    const {login} = useAuthContext();
    const navigate = useNavigate();

    const onFinish = async ({username, password}: FormValues) => {
        await login(username, password);
        navigate('/items');
    };

    return (
        <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <div className="w-full max-w-sm">
            <Title>Login</Title>
            <Form onFinish={onFinish} layout="vertical">
                <Form.Item name="username" label="Username" rules={[{required: true}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name="password" label="Password" rules={[{required: true}]}>
                    <Input.Password/>
                </Form.Item>
                <Button type="primary" htmlType="submit" block>Login</Button>
            </Form>
            <div className="mt-4">
                No account? <Link to="/register">Register</Link>
            </div>
        </div>
        </div>
    );
}
