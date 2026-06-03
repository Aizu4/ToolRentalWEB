import {Tag} from "antd";
import {CloseCircleOutlined, ExclamationCircleOutlined} from "@ant-design/icons";

export interface UserRoleTagProps {
    role: string
}


export default function UserRoleTag({role}: UserRoleTagProps) {
    switch (role) {
        case 'ADMIN':
            return <Tag color="blue" variant="outlined">admin</Tag>
        case 'CUSTOMER':
            return <Tag color="green" variant="outlined">customer</Tag>
        case 'SUSPENDED':
            return <Tag color="orange" icon={<ExclamationCircleOutlined />} variant="outlined">suspended</Tag>
        default:
            return <Tag color="red" icon={ <CloseCircleOutlined />} variant="outlined">unknown</Tag>
    }
}