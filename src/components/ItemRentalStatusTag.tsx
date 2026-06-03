import {Tag} from 'antd';
import {QuestionCircleOutlined} from '@ant-design/icons';
import type {RentalStatus} from '../hooks/api/useRentals.ts';
import {RENTAL_STATUS_META} from './rentalStatusMeta.tsx';

export interface ItemRentalStatusTagProps {
    status: RentalStatus
}

export default function ItemRentalStatusTag({status}: ItemRentalStatusTagProps) {
    const meta = RENTAL_STATUS_META[status];
    if (!meta) return <Tag color="red" icon={<QuestionCircleOutlined/>} variant="outlined">unknown</Tag>;
    return <Tag color={meta.color} icon={meta.icon} variant="outlined">{meta.label}</Tag>;
}
