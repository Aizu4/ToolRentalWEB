import {Tag} from 'antd';
import type {ReactNode} from 'react';
import {CloseCircleOutlined, ExclamationCircleOutlined} from '@ant-design/icons';
import type {UserRole} from '../context/authTypes.ts';

export interface UserRoleTagProps {
    role: UserRole
}

const META: Record<UserRole, {color: string; label: string; icon?: ReactNode}> = {
    ADMIN:     {color: 'blue',   label: 'admin'},
    CUSTOMER:  {color: 'green',  label: 'customer'},
    SUSPENDED: {color: 'orange', label: 'suspended', icon: <ExclamationCircleOutlined/>},
};

export default function UserRoleTag({role}: UserRoleTagProps) {
    const meta = META[role];
    if (!meta) return <Tag color="red" icon={<CloseCircleOutlined/>} variant="outlined">unknown</Tag>;
    return <Tag color={meta.color} icon={meta.icon} variant="outlined">{meta.label}</Tag>;
}
